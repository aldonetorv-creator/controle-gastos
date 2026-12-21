// Porta de entrada: a página (pasta public/) é servida direto pelo Cloudflare; aqui ficam as rotas /api/.
import { Dados } from './dados.js';
import { chamarIA } from './ia.js';

export { Dados };

const COOKIE = '__Host-cg';
const SEGURANCA = { 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' };
const json = (obj, status = 200, extra = {}) => new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', ...SEGURANCA, ...extra } });
const cookie = (valor, maxAge) => `${COOKIE}=${valor}; Path=/; HttpOnly; Secure; SameSite=Strict${maxAge != null ? `; Max-Age=${maxAge}` : ''}`;

function lerCookie(req) {
  for (const p of (req.headers.get('Cookie') || '').split(';')) {
    const i = p.indexOf('=');
    if (i > 0 && p.slice(0, i).trim() === COOKIE) return p.slice(i + 1).trim();
  }
  return '';
}

async function corpo(req, max) {
  const n = Number(req.headers.get('Content-Length'));
  if (n > max) return null;
  const t = await req.text();
  return t.length > max ? null : t;
}

const LIMITE = { login: 2_000, faceid: 16_000, docs: 4_000_000, ia: 200_000 };

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return new Response('Página não encontrada.', { status: 404, headers: SEGURANCA });
    let r;
    try {
      r = await api(req, env, ctx, url);
    } catch (e) {
      console.error('api', url.pathname, e?.stack || String(e));
      r = json({ erro: 'interno' }, 500);
    }
    // Toda resposta diz qual versão do app está publicada; quando muda, a página recarrega sozinha.
    if (env.VERSAO?.id) r.headers.set('X-Versao', env.VERSAO.id);
    return r;
  }
};

async function api(req, env, ctx, url) {
  const rota = url.pathname, post = req.method === 'POST';
  if (!post && req.method !== 'GET') return json({ erro: 'metodo' }, 405);
  if (post) {
    // Só aceita pedidos feitos pela própria página.
    if (req.headers.get('Origin') !== url.origin) return json({ erro: 'origem' }, 403);
    if (!(req.headers.get('Content-Type') || '').startsWith('application/json')) return json({ erro: 'formato' }, 415);
  }
  const db = env.DADOS.get(env.DADOS.idFromName('principal'));
  const token = lerCookie(req);

  if (rota === '/api/login' && post) {
    const t = await corpo(req, LIMITE.login);
    let b; try { b = JSON.parse(t); } catch { return json({ erro: 'formato' }, 400); }
    const r = await db.login({ usuario: b?.usuario, senha: b?.senha, ip: req.headers.get('CF-Connecting-IP') || 'local', lembrar: !!b?.lembrar, faceid: !!b?.faceid });
    if (r.erro === 'bloqueado') return json(r, 429);
    if (r.erro) return json(r, 401);
    return json({ usuario: r.usuario, nome: r.nome, login: r.login, ia: r.ia }, 200, { 'Set-Cookie': cookie(r.token, r.maxAge) });
  }

  // Face ID: o endereço do site (rpId) amarra a chave do iPhone a este site.
  if (rota.startsWith('/api/faceid/') && post) {
    const t = await corpo(req, LIMITE.faceid);
    if (t == null) return json({ erro: 'grande' }, 413);
    let b; try { b = JSON.parse(t); } catch { return json({ erro: 'formato' }, 400); }
    const rpId = url.hostname, ip = req.headers.get('CF-Connecting-IP') || 'local';
    let r;
    if (rota === '/api/faceid/opcoes') r = await db.faceidOpcoes(token, b?.tipo === 'cadastro' ? 'cadastro' : 'entrada', rpId);
    else if (rota === '/api/faceid/cadastrar') r = await db.faceidCadastrar(token, b, url.origin, rpId);
    else if (rota === '/api/faceid/entrar') {
      r = await db.faceidEntrar(b, url.origin, rpId, ip);
      if (!r.erro) return json({ usuario: r.usuario, nome: r.nome, login: r.login, ia: r.ia }, 200, { 'Set-Cookie': cookie(r.token, r.maxAge) });
    } else return json({ erro: 'rota' }, 404);
    if (r.erro === 'sessao') return json(r, 401);
    if (r.erro === 'bloqueado') return json(r, 429);
    return json(r, r.erro ? 400 : 200);
  }

  if (rota === '/api/versao' && !post) return json({ ok: true });

  if (rota === '/api/eu' && !post) {
    const s = await db.eu(token);
    if (!s) return json({ erro: 'sessao' }); // sem login ainda: não é erro, a página mostra a tela de entrar
    return json({ usuario: s.usuario, nome: s.nome, login: s.login, ia: s.ia }, 200, s.renovar ? { 'Set-Cookie': cookie(token, s.renovar) } : {});
  }

  if (rota === '/api/sair' && post) {
    await db.sair(token);
    return json({ ok: true }, 200, { 'Set-Cookie': cookie('', 0) });
  }

  if (rota === '/api/docs' && !post) {
    const txt = await db.ler(token, url.searchParams.get('desde'));
    if (txt == null) return json({ erro: 'sessao' }, 401);
    return new Response(txt, { headers: { 'Content-Type': 'application/json; charset=utf-8', ...SEGURANCA } });
  }

  if (rota === '/api/docs' && post) {
    const t = await corpo(req, LIMITE.docs);
    if (t == null) return json({ erro: 'grande' }, 413);
    const r = await db.gravar(token, t);
    if (r.erro === 'sessao') return json(r, 401);
    return json(r, r.erro ? 400 : 200);
  }

  if (rota === '/api/uso' && !post) {
    const r = await db.uso(token);
    return r ? json(r) : json({ erro: 'sessao' }, 401);
  }

  if ((rota === '/api/ia/extrato' || rota === '/api/ia/analise') && post) {
    const tipo = rota.slice(8);
    const t = await corpo(req, LIMITE.ia);
    if (t == null) return json({ erro: 'grande' }, 413);
    let b; try { b = JSON.parse(t); } catch { return json({ erro: 'formato' }, 400); }
    const e = validar(tipo, b);
    if (!e) return json({ erro: 'formato' }, 400);
    const res = await db.reservarIA(token);
    if (res.erro === 'sessao') return json(res, 401);
    if (res.erro) return json(res);
    if (!env.ANTHROPIC_API_KEY) return json({ erro: 'sem_chave' });
    return respostaLonga(ctx, async () => {
      const r = await chamarIA(env, tipo, e);
      if (r.uso) await db.registrarIA(tipo, r.uso.ent, r.uso.sai).catch(err => console.error('uso', String(err)));
      return r.erro ? { erro: r.erro } : { r: r.r };
    });
  }

  return json({ erro: 'rota' }, 404);
}

function validar(tipo, b) {
  if (!b || typeof b !== 'object') return null;
  if (tipo === 'analise') return typeof b.dados === 'string' && b.dados.length > 0 && b.dados.length <= 80_000 ? { dados: b.dados } : null;
  const n = Math.floor(Number(b.n)), N = Math.floor(Number(b.N));
  if (typeof b.texto !== 'string' || !b.texto.trim() || b.texto.length > 24_000 || !(n >= 1 && N >= n && N <= 500)) return null;
  return {
    texto: b.texto, n, N,
    titular: typeof b.titular === 'string' ? b.titular.replace(/\s+/g, ' ').trim().slice(0, 80) : '',
    ano: /^20\d\d$/.test(String(b.ano ?? '')) ? String(b.ano) : ''
  };
}

// A IA pode levar mais de um minuto. A resposta começa na hora e manda um espaço a cada 10 s,
// para o celular não desistir da conexão; no fim vem o JSON (espaços antes dele não atrapalham).
function respostaLonga(ctx, tarefa) {
  const { readable, writable } = new TransformStream();
  const w = writable.getWriter(), enc = new TextEncoder();
  const iv = setInterval(() => { w.write(enc.encode(' ')).catch(() => {}); }, 10_000);
  ctx.waitUntil((async () => {
    let fim;
    try { fim = await tarefa(); } catch (err) { console.error('ia', err?.stack || String(err)); fim = { erro: 'interno' }; }
    clearInterval(iv);
    await w.write(enc.encode(JSON.stringify(fim))).catch(() => {});
    await w.close().catch(() => {});
  })());
  return new Response(readable, { headers: { 'Content-Type': 'text/event-stream; charset=utf-8', ...SEGURANCA, 'Cache-Control': 'no-store, no-transform' } });
}
