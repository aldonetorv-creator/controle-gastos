// Banco de dados do app: um Durable Object com SQLite (plano grátis do Cloudflare).
// Guarda os lançamentos, as sessões de login, as tentativas erradas e o uso da IA.
import { DurableObject } from 'cloudflare:workers';
import { ALGS, algAceito, b64url as b64, conferirAssinatura, deB64url, iguais, importarChave, lerAutenticador, lerCliente, resumo } from './faceid.js';

// Quem pode entrar. A senha de cada um é um segredo cadastrado no painel do Cloudflare.
export const USUARIOS = {
  caio_henrique: { nome: 'Caio', login: 'Caio_Henrique', segredo: 'SENHA_CAIO' },
  admin: { nome: 'Admin', login: 'admin', segredo: 'SENHA_ADMIN' }
};

const MIN = 60e3, HORA = 60 * MIN, DIA = 24 * HORA;
const SESSAO_LEMBRAR = 90 * DIA, SESSAO_CURTA = 12 * HORA;
// Com Face ID, a sessão acaba depois de 15 minutos sem usar o app; aí o app pede o Face ID de novo.
const FACEID_INATIVO = 15 * MIN, DESAFIO_VALE = 5 * MIN, MAX_CHAVES = 10;
// Tipos de sessão (coluna "lembrar" da tabela sessoes).
const MODO = { curta: 0, lembrar: 1, faceid: 2 };
// Tentativas erradas: 5 em 15 minutos por usuário e aparelho; 30 em 1 hora por usuário; Face ID: 10 em 15 minutos por aparelho.
const LIM_IP = [5, 15 * MIN], LIM_USUARIO = [30, HORA], LIM_FACEID = [10, 15 * MIN];
// Só estes caminhos podem ser gravados.
const CAMINHO = /^(recorrentes\/[A-Za-z0-9_-]{1,40}|meses\/\d{4}-(0[1-9]|1[0-2])\/(itens|lotes)\/[A-Za-z0-9_-]{1,40}|analises\/\d{4}-(0[1-9]|1[0-2])|config\/geral)$/;
const MAX_DOC = 300_000, MAX_OPS = 300;
// Preço do modelo (US$ por milhão de tokens), para estimar o gasto do mês.
const PRECO = { ent: 4, sai: 20 };

const enc = new TextEncoder();
const sha = s => crypto.subtle.digest('SHA-256', enc.encode(s));
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const b64url = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
// Mês no horário de Brasília (sem horário de verão desde 2019).
export const mesBR = () => new Date(Date.now() - 3 * HORA).toISOString().slice(0, 7);

export class Dados extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS docs (path TEXT PRIMARY KEY, data TEXT, ver INTEGER NOT NULL);
      CREATE INDEX IF NOT EXISTS docs_ver ON docs(ver);
      CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS sessoes (hash TEXT PRIMARY KEY, usuario TEXT NOT NULL, lembrar INTEGER NOT NULL, expira INTEGER NOT NULL, criado INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS falhas (chave TEXT PRIMARY KEY, n INTEGER NOT NULL, desde INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS uso (mes TEXT NOT NULL, tipo TEXT NOT NULL, n INTEGER NOT NULL, ent INTEGER NOT NULL, sai INTEGER NOT NULL, PRIMARY KEY (mes, tipo));
      CREATE TABLE IF NOT EXISTS chaves (id TEXT PRIMARY KEY, usuario TEXT NOT NULL, spki TEXT NOT NULL, alg INTEGER NOT NULL, contador INTEGER NOT NULL, criado INTEGER NOT NULL, usado INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS desafios (ch TEXT PRIMARY KEY, tipo TEXT NOT NULL, usuario TEXT, expira INTEGER NOT NULL);
    `);
  }

  /* ---------- login ---------- */
  #espera(chave, [max, janela], agora) {
    const r = this.sql.exec('SELECT n, desde FROM falhas WHERE chave = ?', chave).toArray()[0];
    return r && agora - r.desde < janela && r.n >= max ? janela - (agora - r.desde) : 0;
  }
  #contar(chave, [, janela], agora, k = 1) {
    const r = this.sql.exec('SELECT n, desde FROM falhas WHERE chave = ?', chave).toArray()[0];
    if (!r || agora - r.desde >= janela) { if (k > 0) this.sql.exec('INSERT OR REPLACE INTO falhas VALUES (?, ?, ?)', chave, k, agora); }
    else this.sql.exec('UPDATE falhas SET n = MAX(0, n + ?) WHERE chave = ?', k, chave);
  }

  async login({ usuario, senha, ip, lembrar, faceid }) {
    const u = String(usuario ?? '').trim().toLowerCase().slice(0, 60);
    const agora = Date.now(), kIp = `ip:${u}:${ip}`, kU = `u:${u}`;
    const espera = Math.max(this.#espera(kIp, LIM_IP, agora), this.#espera(kU, LIM_USUARIO, agora));
    if (espera) return { erro: 'bloqueado', minutos: Math.ceil(espera / MIN) };
    // Conta a tentativa antes de conferir (evita corrida entre tentativas simultâneas).
    this.#contar(kIp, LIM_IP, agora); this.#contar(kU, LIM_USUARIO, agora);
    const conf = Object.hasOwn(USUARIOS, u) ? USUARIOS[u] : null;
    const certa = conf ? this.env[conf.segredo] : '';
    // Compara resumos de tamanho igual em tempo constante, mesmo quando o usuário não existe.
    const a = await sha('cg:' + String(senha ?? '')), b = await sha('cg:' + (certa || crypto.randomUUID()));
    if (!(crypto.subtle.timingSafeEqual(a, b) && conf && typeof certa === 'string' && certa)) return { erro: 'senha' };
    this.sql.exec('DELETE FROM falhas WHERE chave = ?', kIp);
    this.#contar(kU, LIM_USUARIO, agora, -1);
    // Em aparelho com Face ID ativado, entrar pela senha segue a mesma regra do Face ID.
    return this.#novaSessao(u, faceid ? MODO.faceid : lembrar ? MODO.lembrar : MODO.curta);
  }

  async #novaSessao(u, modo) {
    const agora = Date.now(), token = b64url(crypto.getRandomValues(new Uint8Array(32)));
    const dur = modo === MODO.lembrar ? SESSAO_LEMBRAR : modo === MODO.faceid ? FACEID_INATIVO : SESSAO_CURTA;
    this.sql.exec('INSERT INTO sessoes VALUES (?, ?, ?, ?, ?)', hex(await sha(token)), u, modo, Date.now() + dur, agora);
    this.sql.exec('DELETE FROM sessoes WHERE expira < ?', agora);
    this.sql.exec('DELETE FROM falhas WHERE desde < ?', agora - 2 * HORA);
    return { token, maxAge: modo === MODO.lembrar ? SESSAO_LEMBRAR / 1000 : null, ...this.#quem(u) };
  }

  #quem(u) { return { usuario: u, nome: USUARIOS[u]?.nome || u, login: USUARIOS[u]?.login || u, ia: !!this.env.ANTHROPIC_API_KEY }; }

  async #sessao(token) {
    if (typeof token !== 'string' || token.length < 30 || token.length > 100) return null;
    const h = hex(await sha(token)), agora = Date.now();
    const r = this.sql.exec('SELECT usuario, lembrar, expira FROM sessoes WHERE hash = ?', h).toArray()[0];
    if (!r || r.expira < agora || !Object.hasOwn(USUARIOS, r.usuario)) return null;
    let renovar = null;
    // Quem pediu para lembrar não precisa entrar de novo enquanto usar o app.
    if (r.lembrar === MODO.lembrar && r.expira - agora < SESSAO_LEMBRAR - 7 * DIA) {
      this.sql.exec('UPDATE sessoes SET expira = ? WHERE hash = ?', agora + SESSAO_LEMBRAR, h);
      renovar = SESSAO_LEMBRAR / 1000;
    }
    // Com Face ID, cada uso empurra o fim da sessão para 15 minutos depois.
    if (r.lembrar === MODO.faceid && agora + FACEID_INATIVO - r.expira > MIN) {
      this.sql.exec('UPDATE sessoes SET expira = ? WHERE hash = ?', agora + FACEID_INATIVO, h);
    }
    return { ...this.#quem(r.usuario), renovar, hash: h };
  }

  /* ---------- Face ID (chaves de acesso) ---------- */
  #novoDesafio(tipo, usuario) {
    const agora = Date.now();
    this.sql.exec('DELETE FROM desafios WHERE expira < ?', agora);
    // Pedir desafio não exige login: limita quantos ficam guardados.
    const n = this.sql.exec('SELECT COUNT(*) AS n FROM desafios').one().n;
    if (n >= 200) this.sql.exec('DELETE FROM desafios WHERE ch IN (SELECT ch FROM desafios ORDER BY expira LIMIT ?)', n - 199);
    const ch = b64url(crypto.getRandomValues(new Uint8Array(32)));
    this.sql.exec('INSERT INTO desafios VALUES (?, ?, ?, ?)', ch, tipo, usuario ?? null, agora + DESAFIO_VALE);
    return ch;
  }
  // Cada desafio vale uma vez só.
  #gastarDesafio(ch, tipo) {
    if (typeof ch !== 'string' || ch.length > 100) return null;
    const r = this.sql.exec('SELECT tipo, usuario, expira FROM desafios WHERE ch = ?', ch).toArray()[0];
    if (r) this.sql.exec('DELETE FROM desafios WHERE ch = ?', ch);
    return r && r.tipo === tipo && r.expira >= Date.now() ? r : null;
  }

  async faceidOpcoes(token, tipo, rpId) {
    if (tipo !== 'cadastro') return { desafio: this.#novoDesafio('entrada'), rpId };
    const s = await this.#sessao(token);
    if (!s) return { erro: 'sessao' };
    const conf = USUARIOS[s.usuario];
    return {
      desafio: this.#novoDesafio('cadastro', s.usuario), rpId, algs: ALGS,
      // Identificador fixo por pessoa: cadastrar de novo no mesmo iPhone substitui a chave antiga.
      uid: b64((await resumo('cg-faceid:' + s.usuario)).subarray(0, 16)), login: conf.login, nome: conf.nome
    };
  }

  async faceidCadastrar(token, b, origem, rpId) {
    const s = await this.#sessao(token);
    if (!s) return { erro: 'sessao' };
    const id = deB64url(b?.id, 1400), cliente = deB64url(b?.cliente, 4000), auth = deB64url(b?.auth, 3000), spki = deB64url(b?.spki, 2000), alg = Number(b?.alg);
    if (!id || !cliente || !auth || !spki || !algAceito(alg)) return { erro: 'formato' };
    const d = this.#gastarDesafio(lerCliente(cliente, 'webauthn.create', origem), 'cadastro');
    if (!d || d.usuario !== s.usuario) return { erro: 'faceid_expirou' };
    const a = await lerAutenticador(auth, rpId);
    if (!a?.credId || !iguais(a.credId, id)) return { erro: 'faceid' };
    try { await importarChave(spki, alg); } catch { return { erro: 'faceid' }; }
    const idTxt = b64(id), agora = Date.now();
    const dono = this.sql.exec('SELECT usuario FROM chaves WHERE id = ?', idTxt).toArray()[0];
    if (dono && dono.usuario !== s.usuario) return { erro: 'faceid' };
    this.sql.exec('INSERT OR REPLACE INTO chaves VALUES (?, ?, ?, ?, ?, ?, ?)', idTxt, s.usuario, b64(spki), alg, a.contador, agora, agora);
    this.sql.exec('DELETE FROM chaves WHERE usuario = ? AND id NOT IN (SELECT id FROM chaves WHERE usuario = ? ORDER BY usado DESC LIMIT ?)', s.usuario, s.usuario, MAX_CHAVES);
    // A sessão deste aparelho passa a seguir a regra do Face ID (acaba depois de um tempo sem uso).
    this.sql.exec('UPDATE sessoes SET lembrar = ?, expira = ? WHERE hash = ?', MODO.faceid, agora + FACEID_INATIVO, s.hash);
    return { ok: true };
  }

  async faceidEntrar(b, origem, rpId, ip) {
    const agora = Date.now(), kIp = `faceid:${ip}`;
    const espera = this.#espera(kIp, LIM_FACEID, agora);
    if (espera) return { erro: 'bloqueado', minutos: Math.ceil(espera / MIN) };
    const id = deB64url(b?.id, 1400), cliente = deB64url(b?.cliente, 4000), auth = deB64url(b?.auth, 3000), assinatura = deB64url(b?.assinatura, 1000);
    if (!id || !cliente || !auth || !assinatura) return { erro: 'formato' };
    if (!this.#gastarDesafio(lerCliente(cliente, 'webauthn.get', origem), 'entrada')) return { erro: 'faceid_expirou' };
    const idTxt = b64(id);
    const k = this.sql.exec('SELECT usuario, spki, alg, contador FROM chaves WHERE id = ?', idTxt).toArray()[0];
    if (!k || !Object.hasOwn(USUARIOS, k.usuario)) { this.#contar(kIp, LIM_FACEID, agora); return { erro: 'faceid_desconhecido' }; }
    const a = await lerAutenticador(auth, rpId);
    const ok = a && await conferirAssinatura(deB64url(k.spki, 4000), k.alg, auth, cliente, assinatura);
    // O contador só pode subir (o iPhone manda sempre 0, e aí não há o que comparar).
    if (!ok || ((a.contador || k.contador) && a.contador <= k.contador)) { this.#contar(kIp, LIM_FACEID, agora); return { erro: 'faceid' }; }
    this.sql.exec('UPDATE chaves SET contador = ?, usado = ? WHERE id = ?', a.contador, agora, idTxt);
    return this.#novaSessao(k.usuario, MODO.faceid);
  }

  async eu(token) {
    const s = await this.#sessao(token);
    return s && { usuario: s.usuario, nome: s.nome, login: s.login, ia: s.ia, renovar: s.renovar };
  }

  async sair(token) {
    const s = await this.#sessao(token);
    if (s) this.sql.exec('DELETE FROM sessoes WHERE hash = ?', s.hash);
  }

  /* ---------- lançamentos ---------- */
  #ver() { return this.sql.exec("SELECT v FROM meta WHERE k = 'ver'").toArray()[0]?.v || 0; }

  // Devolve o JSON pronto: tudo (full) ou só o que mudou depois da versão "desde".
  async ler(token, desde) {
    if (!await this.#sessao(token)) return null;
    const ver = this.#ver(), d = Math.floor(Number(desde)) || 0;
    const full = !(d > 0 && d <= ver);
    const rows = full ? this.sql.exec('SELECT path, data FROM docs WHERE data IS NOT NULL')
      : this.sql.exec('SELECT path, data FROM docs WHERE ver > ?', d);
    const partes = [];
    for (const r of rows) partes.push('[' + JSON.stringify(r.path) + ',' + (r.data ?? 'null') + ']');
    return `{"ver":${ver},"full":${full},"docs":[${partes.join(',')}]}`;
  }

  // Grava várias mudanças de uma vez: ou entram todas, ou nenhuma.
  async gravar(token, corpo) {
    if (!await this.#sessao(token)) return { erro: 'sessao' };
    let ops;
    try { ops = JSON.parse(corpo)?.ops; } catch { return { erro: 'formato' }; }
    if (!Array.isArray(ops) || !ops.length || ops.length > MAX_OPS) return { erro: 'formato' };
    const prontos = [];
    for (const o of ops) {
      if (!o || typeof o.p !== 'string' || !CAMINHO.test(o.p)) return { erro: 'caminho' };
      if (o.d === null) { prontos.push([o.p, null]); continue; }
      if (!o.d || typeof o.d !== 'object' || Array.isArray(o.d)) return { erro: 'formato' };
      const s = JSON.stringify(o.d);
      if (s.length > MAX_DOC) return { erro: 'grande' };
      prontos.push([o.p, s]);
    }
    let ver = this.#ver();
    this.ctx.storage.transactionSync(() => {
      for (const [p, s] of prontos) {
        ver++;
        this.sql.exec('INSERT INTO docs (path, data, ver) VALUES (?, ?, ?) ON CONFLICT(path) DO UPDATE SET data = excluded.data, ver = excluded.ver', p, s, ver);
      }
      this.sql.exec("INSERT INTO meta (k, v) VALUES ('ver', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", ver);
    });
    return { ver };
  }

  /* ---------- uso da IA ---------- */
  #custo(mes) {
    const r = this.sql.exec('SELECT SUM(ent) AS e, SUM(sai) AS s FROM uso WHERE mes = ?', mes).one();
    return ((r.e || 0) * PRECO.ent + (r.s || 0) * PRECO.sai) / 1e6;
  }
  #limite() { const v = Number(this.env.LIMITE_DOLARES_MES); return Number.isFinite(v) && v > 0 ? v : 25; }

  async reservarIA(token) {
    const s = await this.#sessao(token);
    if (!s) return { erro: 'sessao' };
    if (this.#custo(mesBR()) >= this.#limite()) return { erro: 'cota' };
    return { ok: true };
  }

  registrarIA(tipo, ent, sai) {
    this.sql.exec('INSERT INTO uso VALUES (?, ?, 1, ?, ?) ON CONFLICT(mes, tipo) DO UPDATE SET n = n + 1, ent = ent + excluded.ent, sai = sai + excluded.sai',
      mesBR(), String(tipo), Math.max(0, ent | 0), Math.max(0, sai | 0));
  }

  async uso(token) {
    if (!await this.#sessao(token)) return null;
    const mes = mesBR(), n = {};
    for (const r of this.sql.exec('SELECT tipo, n FROM uso WHERE mes = ?', mes)) n[r.tipo] = r.n;
    return { mes, extrato: n.extrato || 0, analise: n.analise || 0, dolares: Math.round(this.#custo(mes) * 100) / 100, limite: this.#limite() };
  }
}
