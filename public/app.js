{
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const ymHoje = () => hoje().slice(0, 7);
const addM = (ym, k) => { const [y, m] = ym.split('-').map(Number); const t = y * 12 + (m - 1) + k; return `${Math.floor(t / 12)}-${pad(t % 12 + 1)}`; };
const MES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const nomeMes = ym => MES[+ym.slice(5, 7) - 1];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const diasMes = ym => new Date(+ym.slice(0, 4), +ym.slice(5, 7), 0).getDate();
const F2 = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const F0 = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0, maximumFractionDigits: 0 });
const brl = c => F2.format((c || 0) / 100);
const brl0 = c => F0.format(Math.round((c || 0) / 100));
const pc = x => Math.round(x * 100) + '%';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = v => { v = Number(v); return Number.isFinite(v) ? Math.round(v) : 0; };
let seq = 0;
const novoId = () => Date.now().toString(36) + (seq++ % 1296).toString(36).padStart(2, '0') + Math.random().toString(36).slice(2, 7);
const clone = o => JSON.parse(JSON.stringify(o ?? null));
const obj = o => (o && typeof o === 'object' && !Array.isArray(o)) ? o : {};
const semAcento = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const dataBR = d => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sv = (p, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC = {
  casa: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  raio: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  carrinho: '<path d="M3 4h2l2.5 11h10.5l2-8H6.3"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>',
  carro: '<path d="M5 17v-5l2-5h10l2 5v5z"/><path d="M5 12h14M6 17v2M18 17v2"/>',
  coracao: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  livro: '<path d="M4 19V5a2 2 0 0 1 2-2h14v14H6a2 2 0 0 0 0 4h14"/>',
  cartao: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
  pata: '<circle cx="8" cy="8" r="1.6"/><circle cx="16" cy="8" r="1.6"/><circle cx="5" cy="12.5" r="1.4"/><circle cx="19" cy="12.5" r="1.4"/><path d="M12 12c-3 0-5 4-5 6s2 2 5 2 5 0 5-2-2-6-5-6z"/>',
  talher: '<path d="M7 3v18M5 3v5a2 2 0 0 0 4 0V3"/><path d="M17 21V3c-2 1-3 3-3 6s1 4 3 4"/>',
  ingresso: '<path d="M3 8h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M14 9v8"/>',
  play: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',
  sacola: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  gota: '<path d="M12 3c3.5 4.5 5.5 7.3 5.5 10a5.5 5.5 0 0 1-11 0c0-2.7 2-5.5 5.5-10z"/>',
  presente: '<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18M12 9v11M12 9C10 5 6 5 7 8c.5 1 5 1 5 1zM12 9c2-4 6-4 5-1-.5 1-5 1-5 1z"/>',
  aviao: '<path d="M3 12l18-8-6 17-3-7z"/><path d="M12 14l9-10"/>',
  pessoa: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>',
  pontos: '<circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/>',
  sobe: '<path d="M4 17l6-6 4 4 6-6"/><path d="M14 9h6v6"/>',
  entra: '<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 20h14"/>',
  troca: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
  copia: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'
};
const CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';

const CATS = [
  ['moradia','Moradia','ess','casa'],['contas','Contas da casa','ess','raio'],['mercado','Mercado','ess','carrinho'],['transporte','Transporte','ess','carro'],
  ['saude','Saúde','ess','coracao'],['educacao','Educação','ess','livro'],['dividas','Cartão, dívidas e parcelas','ess','cartao'],['pets','Pets','ess','pata'],
  ['delivery','Delivery e restaurantes','estilo','talher'],['lazer','Lazer e saídas','estilo','ingresso'],['assinaturas','Assinaturas e apps','estilo','play'],
  ['compras','Compras','estilo','sacola'],['cuidados','Cuidados pessoais','estilo','gota'],['presentes','Presentes','estilo','presente'],['viagem','Viagens','estilo','aviao'],
  ['pessoas','Pix para pessoas','estilo','pessoa'],['outros','Outros','estilo','pontos'],['invest','Reserva e investimentos','futuro','sobe']
];
const CATS_E = [['salario','Salário'],['vendas','Vendas e serviços'],['pix_recebido','Pix recebidos'],['extra','Freelas e extras'],['beneficio','Benefícios (VR, VA)'],['rendimento','Rendimentos'],['outras','Outras entradas']];
const CAT = Object.fromEntries([...CATS.map(c => [c[0], { nome: c[1], g: c[2], ic: c[3] }]), ...CATS_E.map(c => [c[0], { nome: c[1], g: 'entrada', ic: 'entra' }])]);
const nomeCat = c => CAT[c]?.nome || 'Outros';
const icone = c => `<span class="ico${CAT[c]?.g === 'entrada' || c === 'invest' ? ' in' : ''}">${sv(IC[CAT[c]?.ic] || IC.pontos)}</span>`;
const TIPOS = {
  entrada: { nome: 'Faturamento', dica: 'Tudo o que entra: salário, vendas, serviços, freelas, rendimentos.', cat: 'salario', curta: 'Tudo o que entrou no mês: salário, vendas, Pix recebidos.' },
  fixo: { nome: 'Gastos fixos', dica: 'Mesmo valor todo mês e difícil de cortar: aluguel, condomínio, plano de saúde, parcelas. Repete sozinho nos meses seguintes.', cat: 'moradia', curta: 'Mesmo valor todo mês e difícil de cortar, como aluguel e plano de saúde.', ex: ['Aluguel ou financiamento', 'Condomínio', 'Plano de saúde', 'Faculdade ou curso', 'Parcela do carro', 'Seguro', 'Empréstimo', 'Fatura parcelada'] },
  recorrente: { nome: 'Gastos recorrentes', dica: 'Volta todo mês, mas dá para rever ou cancelar: assinaturas, academia, celular, luz. Repete sozinho; ajuste o valor quando mudar.', cat: 'assinaturas', curta: 'Volta todo mês, mas dá para rever ou cancelar, como assinaturas, academia e luz.', ex: ['Luz', 'Água', 'Gás', 'Internet', 'Celular', 'Streaming (filmes e música)', 'Academia', 'Apps e assinaturas', 'Armazenamento na nuvem'] },
  variavel: { nome: 'Gastos variáveis', dica: 'O dia a dia, que muda conforme o uso: mercado, delivery, transporte, lazer. É onde mais dá para economizar.', cat: 'mercado', curta: 'O dia a dia, como mercado, delivery e transporte. É onde mais dá para economizar.', ex: ['Mercado', 'Delivery', 'Restaurante', 'Uber e 99', 'Gasolina', 'Farmácia', 'Roupas', 'Saídas e lazer'] }
};
const ORDEM = ['entrada', 'fixo', 'recorrente', 'variavel'];
const VIEWS = ['inicio', 'lancamentos', 'analise', 'ia'];
const opcoesCat = (entrada, sel) => entrada
  ? CATS_E.map(([k, n]) => `<option value="${k}"${k === sel ? ' selected' : ''}>${n}</option>`).join('')
  : [['ess', 'Essenciais'], ['estilo', 'Estilo de vida'], ['futuro', 'Futuro']].map(([g, n]) => `<optgroup label="${n}">${CATS.filter(c => c[2] === g).map(c => `<option value="${c[0]}"${c[0] === sel ? ' selected' : ''}>${c[1]}</option>`).join('')}</optgroup>`).join('');

const S = { mes: ymHoje(), view: 'inicio', filtro: '', rec: new Map(), meses: new Map(), cfg: { meta: 20 }, an: new Map(), anLocal: new Map(), edit: null, busca: '', pronto: false, ia: null, iaOk: false, aberto: false, imp: null, impAberto: false, logado: false, abertosL: new Set(), usuario: '', nome: '', login: '', uso: null, fidOferta: false };
let catTocada = false, opener = null;

/* ---------- conversa com o servidor ---------- */
// Erros chegam como { code }: 'sessao', 'rede', 'cancelled' ou o código que o servidor mandou.
async function api(caminho, { body, signal } = {}) {
  let r, d = null;
  try {
    r = await fetch(caminho, body === undefined ? { signal, cache: 'no-store' } : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal });
    const t = await r.text();
    try { d = JSON.parse(t); } catch {}
  } catch (e) { throw { code: e?.name === 'AbortError' ? 'cancelled' : 'rede' }; }
  notarVersao(r.headers.get('X-Versao'));
  if (r.status === 401 && caminho !== '/api/login') { sessaoTerminou(); throw { code: 'sessao' }; }
  if (!r.ok || !d || d.erro) throw { code: d?.erro || 'rede', d };
  return d;
}
const ia = (tipo, body, signal) => api('/api/ia/' + tipo, { body, signal }).then(d => d.r);

/* ---------- login ---------- */
// A senha é conferida no servidor; a página guarda só um cookie de sessão que o JavaScript não lê.
function destrancar(eu) {
  S.usuario = eu.usuario; S.nome = eu.nome || ''; S.login = eu.login || eu.usuario; S.iaOk = !!eu.ia; S.logado = true;
  document.body.classList.remove('trancado', 'iniciando');
  $('lg-erro').textContent = ''; $('lg-fid-erro').textContent = ''; $('lg-pass').value = '';
  estado('Carregando…');
  sincronizar(); carregarUso(); ofertaFid();
  irView(); render();
}
function trancar(msg) {
  S.logado = false; S.fidOferta = false; fechar(); fecharImp(); S.imp = null;
  docs.clear(); pendentes.clear(); versao = 0; S.pronto = false; S.uso = null; S.anLocal.clear(); derivar();
  document.body.classList.remove('iniciando'); document.body.classList.add('trancado');
  $('lg-pass').value = ''; $('lg-erro').textContent = msg || '';
  if (!telaFid()) $('lg-user').focus({ preventScroll: true });
}
// Com Face ID ativado, o fim da sessão é normal (15 minutos sem usar): a tela só pede o Face ID de novo.
function sessaoTerminou() { if (S.logado) trancar(fidLocal() ? '' : 'Sua sessão terminou. Entre de novo.'); }
$('lg-form').addEventListener('submit', async e => {
  e.preventDefault();
  const bt = $('lg-form').querySelector('button[type=submit]');
  const usuario = $('lg-user').value.trim(), senha = $('lg-pass').value;
  if (bt.disabled) return;
  if (!usuario || !senha) { $('lg-erro').textContent = 'Preencha o usuário e a senha.'; return; }
  bt.disabled = true; bt.textContent = 'Entrando…'; $('lg-erro').textContent = '';
  try { destrancar(await api('/api/login', { body: { usuario, senha, lembrar: $('lg-lembrar').checked, faceid: !!fidLocal() } })); }
  catch (err) {
    const min = num(err.d?.minutos) || 15;
    $('lg-erro').textContent = err.code === 'senha' ? 'Usuário ou senha incorretos.'
      : err.code === 'bloqueado' ? `Muitas tentativas erradas. Tente de novo daqui a ${min} ${min === 1 ? 'minuto' : 'minutos'}.`
      : 'Não foi possível entrar agora. Confira a internet e tente de novo.';
    $('lg-pass').value = ''; $('lg-pass').focus();
  } finally { bt.disabled = false; bt.textContent = 'Entrar'; }
});
$('sair').addEventListener('click', async () => {
  $('sair').disabled = true;
  await filaGrav.catch(() => {});
  await api('/api/sair', { body: {} }).catch(() => {});
  location.replace(location.pathname);
});

/* ---------- Face ID ---------- */
// Usa as chaves de acesso do iPhone (passkeys): o Face ID libera uma chave que fica guardada no aparelho,
// e o servidor confere a assinatura dela. Nem a página nem o servidor veem o rosto ou a chave privada.
const BIO = /iPhone|iPad|iPod/.test(navigator.userAgent) ? 'Face ID' : 'biometria';
const FID = 'cg-faceid', FID_NAO = 'cg-faceid-nao', DIA_MS = 864e5;
const b64u = buf => { let s = ''; for (const b of new Uint8Array(buf)) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const deB64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - s.length % 4) % 4)), c => c.charCodeAt(0));
const lerLocal = k => { try { return localStorage.getItem(k); } catch { return null; } };
const gravarLocal = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch {} };
// Quem ativou o Face ID neste aparelho: { usuario, nome }.
const fidLocal = () => { try { const f = JSON.parse(lerLocal(FID) || 'null'); return f?.usuario ? f : null; } catch { return null; } };
let fidSuporte = null;
const temFaceId = () => fidSuporte ??= (async () => {
  try {
    return !!(window.PublicKeyCredential && typeof window.AuthenticatorAttestationResponse?.prototype?.getPublicKey === 'function'
      && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable());
  } catch { return false; }
})();
// O desafio do servidor é buscado antes do toque: o Safari só abre o Face ID logo depois de um toque.
const opFid = { entrada: null, cadastro: null };
async function prepararFid(tipo) {
  try { opFid[tipo] = { ...await api('/api/faceid/opcoes', { body: { tipo } }), t: Date.now() }; } catch { opFid[tipo] = null; }
}
async function pegarOpFid(tipo) {
  let o = opFid[tipo]; opFid[tipo] = null;
  if (!o || Date.now() - o.t > 4 * 60e3) { await prepararFid(tipo); o = opFid[tipo]; opFid[tipo] = null; }
  return o;
}
const erroFid = e => ({ code: e?.name === 'NotAllowedError' || e?.name === 'AbortError' ? 'cancelado' : 'aparelho' });

// Tela de entrar: com Face ID ativado neste aparelho, mostra só o botão do Face ID (a senha fica num link).
function telaFid() {
  const f = fidLocal();
  $('login').classList.toggle('fid', !!f);
  $('login').classList.toggle('comfid', !!f);
  $('lg-fid').hidden = !f;
  $('lg-fid-erro').textContent = '';
  $('lg-fid-t').textContent = 'Entrar com ' + BIO;
  $('lg-sub').textContent = f ? `Oi, ${f.nome || 'tudo bem'}! Toque no botão para entrar.` : 'Entre para ver e lançar as finanças do mês.';
  if (f) prepararFid('entrada');
  return !!f;
}
function mostrarSenha(msg) {
  const f = fidLocal();
  $('login').classList.remove('fid');
  $('login').classList.toggle('comfid', !!f);
  if (!f) $('lg-fid').hidden = true;
  if (f && !$('lg-user').value) $('lg-user').value = f.login || f.usuario;
  $('lg-erro').textContent = msg || '';
  ($('lg-user').value ? $('lg-pass') : $('lg-user')).focus();
}
$('lg-senha').addEventListener('click', () => mostrarSenha());
$('lg-fid-bt').addEventListener('click', async () => {
  const bt = $('lg-fid-bt');
  if (bt.disabled) return;
  bt.disabled = true; $('lg-fid-erro').textContent = '';
  try {
    const o = await pegarOpFid('entrada');
    if (!o) throw { code: 'rede' };
    let cred;
    try { cred = await navigator.credentials.get({ publicKey: { challenge: deB64u(o.desafio), rpId: o.rpId, userVerification: 'required', timeout: 120000 } }); }
    catch (e) { throw erroFid(e); }
    if (!cred) throw { code: 'cancelado' };
    const r = cred.response;
    const eu = await api('/api/faceid/entrar', { body: { id: b64u(cred.rawId), cliente: b64u(r.clientDataJSON), auth: b64u(r.authenticatorData), assinatura: b64u(r.signature) } });
    gravarLocal(FID, JSON.stringify({ usuario: eu.usuario, nome: eu.nome, login: eu.login }));
    destrancar(eu);
  } catch (err) {
    const c = err?.code, min = num(err?.d?.minutos) || 15;
    if (c === 'faceid_desconhecido') { gravarLocal(FID, null); mostrarSenha(`O ${BIO} deste aparelho não está mais cadastrado. Entre com a senha para ativar de novo.`); }
    else $('lg-fid-erro').textContent = c === 'cancelado' ? ''
      : c === 'rede' ? 'Sem conexão com a internet. Confira a rede e tente de novo.'
      : c === 'bloqueado' ? `Muitas tentativas. Tente de novo daqui a ${min} ${min === 1 ? 'minuto' : 'minutos'} ou entre com a senha.`
      : c === 'faceid_expirou' ? 'Demorou um pouco. Toque de novo.'
      : `Não deu para entrar com ${BIO}. Tente de novo ou entre com a senha.`;
    if (!S.logado) prepararFid('entrada');
  } finally { bt.disabled = false; }
});

// Oferta de ativar, no Início: só em aparelho com Face ID (ou outra biometria) e enquanto não foi ativado aqui.
async function ofertaFid() {
  const ok = !fidLocal() && !(num(lerLocal(FID_NAO)) > Date.now()) && await temFaceId();
  S.fidOferta = ok && S.logado;
  if (S.fidOferta) {
    $('fid-of-t').textContent = 'Entrar com ' + BIO;
    $('fid-of-p').textContent = BIO === 'Face ID'
      ? 'Da próxima vez, é só olhar para o celular, sem digitar a senha. Por segurança, o app pede o Face ID sempre que você volta depois de 15 minutos sem usar.'
      : 'Entre sem digitar a senha. Por segurança, o app pede a biometria sempre que você volta depois de 15 minutos sem usar.';
    $('fid-erro').textContent = '';
    prepararFid('cadastro');
  }
  agendar();
}
async function ativarFid(bt) {
  if (bt.disabled) return;
  bt.disabled = true; $('fid-erro').textContent = '';
  try {
    const o = await pegarOpFid('cadastro');
    if (!o) throw { code: 'rede' };
    let cred;
    try {
      cred = await navigator.credentials.create({ publicKey: {
        challenge: deB64u(o.desafio), rp: { id: o.rpId, name: 'Controle de Gastos' },
        user: { id: deB64u(o.uid), name: o.login, displayName: o.nome },
        pubKeyCredParams: o.algs.map(alg => ({ type: 'public-key', alg })),
        authenticatorSelection: { authenticatorAttachment: 'platform', residentKey: 'required', requireResidentKey: true, userVerification: 'required' },
        attestation: 'none', timeout: 120000
      } });
    } catch (e) { throw erroFid(e); }
    const r = cred?.response, spki = r?.getPublicKey?.(), auth = r?.getAuthenticatorData?.();
    if (!spki || !auth) throw { code: 'aparelho' };
    await api('/api/faceid/cadastrar', { body: { id: b64u(cred.rawId), cliente: b64u(r.clientDataJSON), auth: b64u(auth), spki: b64u(spki), alg: r.getPublicKeyAlgorithm() } });
    gravarLocal(FID, JSON.stringify({ usuario: S.usuario, nome: S.nome, login: S.login }));
    S.fidOferta = false; agendar();
    toast(BIO === 'Face ID' ? 'Face ID ativado. Da próxima vez, é só olhar para o celular.' : 'Biometria ativada.');
  } catch (err) {
    const c = err?.code;
    if (c !== 'sessao') $('fid-erro').textContent = c === 'cancelado' ? ''
      : c === 'rede' ? 'Sem conexão com a internet. Tente de novo.'
      : c === 'aparelho' ? `Este aparelho não conseguiu ativar o ${BIO}.`
      : 'Não deu para ativar agora. Tente de novo.';
    if (S.logado) prepararFid('cadastro');
  } finally { bt.disabled = false; }
}
function recusarFid() { gravarLocal(FID_NAO, String(Date.now() + 30 * DIA_MS)); S.fidOferta = false; agendar(); }

/* ---------- cálculos ---------- */
function norm(d) {
  const tipo = ORDEM.includes(d?.tipo) ? d.tipo : 'variavel';
  let cat = CAT[d?.cat] ? d.cat : '';
  if (tipo === 'entrada' && CAT[cat]?.g !== 'entrada') cat = 'outras';
  if (tipo !== 'entrada' && (!cat || CAT[cat].g === 'entrada')) cat = 'outros';
  return { tipo, cat, desc: String(d?.desc ?? '').slice(0, 80) || nomeCat(cat), valor: Math.max(0, num(d?.valor)) };
}
const dataOk = (d, ym) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d.startsWith(ym) ? d : ym + '-01';
function itensDoMes(ym) {
  const out = [];
  for (const [id, r] of S.rec) {
    const ini = String(r?.inicio || ''), fim = r?.fim ? String(r.fim) : '';
    if (!/^\d{4}-\d{2}$/.test(ini) || ini > ym || (fim && fim < ym)) continue;
    const a = obj(obj(r.ajustes)[ym]);
    if (a.skip) continue;
    const n = norm(r);
    out.push({ ...n, kind: 'rec', id, dia: Math.min(Math.max(1, num(r.dia) || 1), diasMes(ym)), pago: !!a.pago, ajustado: a.valor != null, valor: a.valor != null ? Math.max(0, num(a.valor)) : n.valor });
  }
  const m = S.meses.get(ym);
  if (m) {
    for (const [id, d] of m.itens) { const data = dataOk(d?.data, ym); out.push({ ...norm(d), kind: 'mes', id, ym, data, dia: +data.slice(8, 10), criado: num(d?.criado) }); }
    for (const [lid, l] of m.lotes) for (const d of Array.isArray(l?.itens) ? l.itens : []) {
      if (!d || typeof d.id !== 'string') continue;
      const data = dataOk(d.data, ym); out.push({ ...norm(d), kind: 'lote', id: d.id, lid, ym, data, dia: +data.slice(8, 10), criado: num(l.criado) });
    }
  }
  return out;
}
function resumo(ym) {
  const it = itensDoMes(ym);
  const t = { it, entrada: 0, fixo: 0, recorrente: 0, variavel: 0, guardado: 0, cats: {}, grupos: { ess: 0, estilo: 0, futuro: 0 } };
  for (const x of it) {
    if (x.tipo === 'entrada') { t.entrada += x.valor; continue; }
    if (x.cat === 'invest') t.guardado += x.valor; else t[x.tipo] += x.valor;
    t.cats[x.cat] = (t.cats[x.cat] || 0) + x.valor;
    t.grupos[CAT[x.cat]?.g || 'estilo'] += x.valor;
  }
  t.gastos = t.fixo + t.recorrente + t.variavel;
  t.sobra = t.entrada - t.gastos - t.guardado;
  t.fut = t.guardado + Math.max(0, t.sobra);
  return t;
}
const contasAbertas = (t, ym) => ym <= ymHoje() ? t.it.filter(x => x.kind === 'rec' && x.tipo !== 'entrada' && !x.pago) : [];
const chave = x => x.kind === 'rec' ? `rec:${x.id}` : x.kind === 'lote' ? `lote:${x.ym}:${x.lid}:${x.id}` : `mes:${x.ym}:${x.id}`;

/* ---------- desenho ---------- */
let raf = 0;
const agendar = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); }); };
function render() {
  if (!S.logado) return;
  $('mes-nome').textContent = cap(nomeMes(S.mes)) + ' ' + S.mes.slice(0, 4);
  $('m-hoje').hidden = S.mes === ymHoje();
  $('s-mes-t').textContent = `Só em ${nomeMes(S.mes)} (só o valor)`;
  $('s-diante-t').textContent = `De ${nomeMes(S.mes)} em diante`;
  for (const v of VIEWS) $('v-' + v).hidden = v !== S.view;
  $('fid-of').hidden = !(S.fidOferta && S.view === 'inicio');
  document.querySelectorAll('.tab').forEach(a => a.dataset.v === S.view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const t = resumo(S.mes);
  renderHero(t);
  if (S.view === 'inicio') renderInicio(t);
  if (S.view === 'lancamentos') renderLista(t);
  if (S.view === 'analise') renderAnalise(t);
  if (S.view === 'ia') renderIA(t);
}

function renderHero(t) {
  const fut = S.mes > ymHoje(), atual = S.mes === ymHoje(), m = nomeMes(S.mes);
  let h = '';
  if (S.view === 'inicio') {
    const rot = fut ? (t.sobra < 0 ? 'Falta prevista' : 'Sobra prevista') : (t.sobra < 0 ? 'Faltou' : 'Sobrou') + (atual ? ' até agora' : ` em ${m}`);
    h = `<p class="hrot">${rot}</p><p class="hbig num">${t.sobra < 0 ? '−' : ''}${brl0(Math.abs(t.sobra))}</p>
<div class="stats"><div><span>Faturamento</span><b class="num">${brl0(t.entrada)}</b></div><div><span>Gastos</span><b class="num">${brl0(t.gastos)}</b></div><div><span>Guardado</span><b class="num">${brl0(t.guardado)}</b></div></div>`;
  } else if (S.view === 'lancamentos') {
    const n = t.it.length;
    h = `<p class="hrot">Gastos de ${m}</p><p class="hbig num">${brl0(t.gastos)}</p><p class="hsub">${n ? `${n} ${n > 1 ? 'lançamentos' : 'lançamento'} · faturamento de ${brl0(t.entrada)}` : 'Nenhum lançamento neste mês ainda.'}</p>`;
  } else if (S.view === 'analise') {
    const E = t.entrada, r = E ? t.fut / E : 0, meta = S.cfg.meta;
    h = `<p class="hrot">Guardou ou sobrou em ${m}</p><p class="hbig num">${E ? pc(r) : '—'}</p><div class="hbar"><i style="width:${E ? Math.min(100, r * 100 / Math.max(meta, 1) * 100).toFixed(1) : 0}%"></i></div><p class="hsub" style="margin-top:0">${!E ? 'Registre o faturamento do mês para calcular.' : r * 100 >= meta ? `Meta de ${meta}% alcançada.` : `Faltam ${brl0(E * meta / 100 - t.fut)} para a meta de ${meta}%.`}</p>`;
  } else {
    h = `<h1 class="htit">Análise com IA</h1><p class="hsub">A IA lê os lançamentos de ${m}, compara com os meses anteriores e mostra onde dá para economizar, com valores.</p>`;
  }
  $('hero').innerHTML = h;
}

function linha(x) {
  const conta = x.kind === 'rec' && x.tipo !== 'entrada';
  const quando = x.kind === 'rec' ? `todo mês, dia ${x.dia}` : dataBR(x.data);
  const extra = [x.ajustado ? 'valor só deste mês' : '', x.cat === 'invest' ? 'guardado' : ''].filter(Boolean).map(s => ' · ' + s).join('');
  const st = conta && S.mes <= ymHoje() ? (x.pago ? ' · pago' : ' · <span class="ap">a pagar</span>') : '';
  const esq = conta ? `<button class="ck" type="button" data-a="pago" aria-pressed="${x.pago}" aria-label="${x.pago ? 'Desmarcar' : 'Marcar'} ${esc(x.desc)} como pago"><span>${CHECK}</span></button>` : icone(x.cat);
  return `<li class="row${x.pago ? ' ok' : ''}" data-k="${esc(chave(x))}">${esq}<button class="rb" type="button" data-a="edit"><span class="rm"><b>${esc(x.desc)}</b><small>${esc(nomeCat(x.cat))} · ${quando}${extra}${st}</small></span><span class="rv num">${x.tipo === 'entrada' ? '+' : ''}${brl(x.valor)}</span></button></li>`;
}
function guardarFoco() { const a = document.activeElement; const r = a?.closest?.('main [data-k]'); return r ? [r.dataset.k, a.dataset.a] : null; }
function voltarFoco(f) { if (f) document.querySelector(`main [data-k="${CSS.escape(f[0])}"] [data-a="${f[1] || 'edit'}"]`)?.focus({ preventScroll: true }); }
const cardImp = () => `<button class="impl" type="button" data-a="imp"><span>Importar extrato do banco (PDF)<small>A IA lê as movimentações e organiza tudo por categoria</small></span>${sv('<path d="M9 5l7 7-7 7"/>')}</button>`;

function renderInicio(t) {
  const el = $('v-inicio'), f = guardarFoco();
  if (!t.it.length) {
    const algum = S.rec.size || [...S.meses.values()].some(m => m.itens.size || m.lotes.size);
    el.innerHTML = !S.pronto ? '<div class="card"><p class="muted">Carregando seus lançamentos…</p></div>' : `<div class="card"><h2 style="margin-bottom:14px">${algum ? `Nada lançado em ${nomeMes(S.mes)} ainda` : 'Comece em três passos'}</h2>
<ol class="passos"><li><span><b>Mande o extrato ou registre o faturamento</b>O jeito mais rápido é enviar o PDF de movimentações do banco. Ou lance à mão o salário e outras entradas.</span></li><li><span><b>Cadastre as contas fixas e recorrentes</b>Aluguel, internet, assinaturas. Elas aparecem sozinhas nos meses seguintes.</span></li><li><span><b>Anote os gastos do dia a dia</b>Mercado, delivery, transporte. Leva dez segundos.</span></li></ol>
<button class="pri" type="button" data-a="imp">Importar extrato em PDF</button><button class="sec2" type="button" data-a="novo">Lançar à mão</button></div>`;
    return;
  }
  const E = t.entrada, base = E || (t.gastos + t.guardado) || 1;
  const L = [['', 'Gastos fixos', t.fixo], ['l', 'Gastos recorrentes', t.recorrente], ['', 'Gastos variáveis', t.variavel], ['g', 'Guardado', t.guardado]];
  if (E) L.push(t.sobra < 0 ? ['f', 'Faltou', -t.sobra] : ['s', 'Sobrou livre', t.sobra]);
  const cem = `<div class="card"><div class="ch"><h2>${E ? 'De cada R$ 100 faturados' : 'Como se dividem os gastos'}</h2></div>${E ? '' : '<p class="muted" style="margin:-6px 0 10px">Registre o faturamento para ver quanto de cada R$ 100 vai para cada coisa.</p>'}<ul class="lst">${L.map(([c, n, v]) => {
    const p = v / base * 100;
    const txt = !E ? Math.round(p) + '% dos gastos' : c === 'f' ? `R$ ${Math.round(p)} a mais a cada 100` : `R$ ${Math.round(p)} de cada 100`;
    return `<li class="br"><div class="t"><span><b>${n}</b><small>${txt}</small></span><span class="v num">${brl0(v)}</span></div><span class="bar"><i class="${c}" style="width:${Math.min(p, 100).toFixed(1)}%"></i></span></li>`;
  }).join('')}</ul><details class="exp"><summary>Qual a diferença entre fixo, recorrente e variável? Veja exemplos</summary><dl>${['fixo', 'recorrente', 'variavel'].map(k => `<dt>${TIPOS[k].nome}</dt><dd>${TIPOS[k].curta}</dd><dd class="exs">${TIPOS[k].ex.map(x => `<span>${x}</span>`).join('')}</dd>`).join('')}</dl><p>Fixos e recorrentes se repetem sozinhos todo mês. A diferença é que os recorrentes são o primeiro lugar para cortar: basta cancelar ou trocar de plano. Os fixos só mudam com renegociação ou uma mudança maior.</p></details></div>`;
  const ap = contasAbertas(t, S.mes);
  const contas = ap.length ? `<div class="card"><div class="ch"><h2>Contas a pagar</h2><span class="num" style="font-weight:700">${brl0(ap.reduce((s, x) => s + x.valor, 0))}</span></div><ul class="lst">${ap.sort((a, b) => a.dia - b.dia).map(linha).join('')}</ul></div>` : '';
  const cs = Object.entries(t.cats).filter(([c]) => c !== 'invest').sort((a, b) => b[1] - a[1]).slice(0, 4), mx = cs[0]?.[1] || 1;
  const cats = cs.length ? `<div class="card"><div class="ch"><h2>Onde mais gastou</h2><a href="#analise">Ver tudo</a></div><ul class="lst">${cs.map(([c, v]) => `<li class="br"><div class="t"><span><b>${esc(nomeCat(c))}</b><small>${t.gastos ? pc(v / t.gastos) + ' dos gastos' : ''}</small></span><span class="v num">${brl0(v)}</span></div><span class="bar"><i style="width:${(v / mx * 100).toFixed(1)}%"></i></span></li>`).join('')}</ul></div>` : '';
  const ult = t.it.filter(x => x.kind !== 'rec').sort((a, b) => b.dia - a.dia || b.criado - a.criado).slice(0, 5);
  const ults = ult.length ? `<div class="card"><div class="ch"><h2>Últimos lançamentos</h2><a href="#lancamentos">Ver todos</a></div><ul class="lst">${ult.map(linha).join('')}</ul></div>` : '';
  el.innerHTML = cem + contas + cats + ults + cardImp();
  voltarFoco(f);
}

function renderLista(t) {
  const q = semAcento(S.busca.trim()), f = guardarFoco();
  document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.f === S.filtro)));
  const tipos = S.filtro ? [S.filtro] : ORDEM;
  let html = tipos.map(tp => {
    const its = t.it.filter(x => x.tipo === tp).sort((a, b) => a.dia - b.dia || a.desc.localeCompare(b.desc, 'pt-BR'));
    const vis = q ? its.filter(x => semAcento(x.desc + ' ' + nomeCat(x.cat)).includes(q)) : its;
    if (!vis.length && (!S.filtro || q)) return '';
    const tot = its.filter(x => x.cat !== 'invest').reduce((s, x) => s + x.valor, 0);
    let corpo;
    if (vis.length > 8 && !q) {
      const g = new Map();
      for (const x of vis) { if (!g.has(x.cat)) g.set(x.cat, []); g.get(x.cat).push(x); }
      corpo = [...g].map(([c, l]) => [c, l, l.reduce((s, x) => s + x.valor, 0)]).sort((a, b) => b[2] - a[2]).map(([c, l, v]) => { const k = tp + ':' + c; return `<details class="ig" data-lg="${esc(k)}"${S.abertosL.has(k) ? ' open' : ''}><summary>${icone(c)}<span class="rm"><b>${esc(nomeCat(c))}</b><small>${l.length} ${l.length > 1 ? 'lançamentos' : 'lançamento'}</small></span><span class="num" style="font-weight:700">${brl0(v)}</span></summary><ul class="lst">${l.map(linha).join('')}</ul></details>`; }).join('');
    } else corpo = `<ul class="lst">${vis.length ? vis.map(linha).join('') : `<li class="vz">Nada em ${TIPOS[tp].nome.toLowerCase()} neste mês.</li>`}</ul>`;
    return `<div class="card"><div class="ch" style="margin-bottom:2px"><h2>${TIPOS[tp].nome}</h2><span class="num" style="font-weight:700">${brl0(tot)}</span></div><p class="tdesc">${TIPOS[tp].curta}</p>${corpo}</div>`;
  }).join('') || `<div class="card"><p class="vz">${q ? 'Nada encontrado nesta busca.' : `Nenhum lançamento em ${nomeMes(S.mes)} ainda. Toque no + para lançar ou importe um extrato.`}</p></div>`;
  const lotes = [...(S.meses.get(S.mes)?.lotes || [])].filter(([, l]) => Array.isArray(l?.itens) && l.itens.length);
  if (lotes.length) html += `<div class="card"><h2 style="margin-bottom:6px">Extratos importados em ${nomeMes(S.mes)}</h2>${lotes.map(([lid, l]) => { const d = new Date(num(l.criado)); return `<div class="lote"><span>${l.itens.length} movimentações<small class="muted" style="display:block;font-size:13px">importadas em ${pad(d.getDate())}/${pad(d.getMonth() + 1)}</small></span><button type="button" data-a="rmlote" data-l="${esc(lid)}">Remover</button></div>`; }).join('')}</div>`;
  $('grupos').innerHTML = html;
  voltarFoco(f);
}

function gerarDicas(ym) {
  const t = resumo(ym), pm = addM(ym, -1), a = resumo(pm), E = t.entrada, meta = S.cfg.meta, L = [];
  const soma = l => l.reduce((s, x) => s + x.valor, 0);
  if (!t.it.length) return L;
  if (ym > ymHoje()) return [['info', `${cap(nomeMes(ym))} ainda não começou`, `Os números mostram só o que já está previsto: o faturamento e as contas que repetem todo mês. Sem gastos variáveis, sobrariam ${brl0(t.sobra)}. As dicas aparecem quando o mês começar.`]];
  if (!E) L.push(['alerta', 'Falta registrar o faturamento do mês', 'Sem o que entrou não dá para saber quanto sobra nem quanto de cada R$ 100 vai para cada coisa.']);
  if (E && t.sobra < 0) L.push(['alerta', `Os gastos passaram ${brl0(-t.sobra)} do faturamento`, 'Comece pelos gastos variáveis: são os mais fáceis de segurar ainda este mês. Evite cobrir a diferença com parcelamento no cartão ou cheque especial.']);
  if (E && t.fixo / E > .5) L.push(['alerta', `Os gastos fixos levam ${pc(t.fixo / E)} do faturamento`, 'Acima de 50% sobra pouco espaço para imprevistos. Vale renegociar ou trocar aluguel, plano de saúde, internet e celular.']);
  const del = t.cats.delivery || 0, mer = t.cats.mercado || 0;
  if (del > 0 && (del >= mer * .5 || (E && del > E * .08))) L.push(['alerta', `${brl0(del)} em delivery e restaurantes`, `${mer ? `É ${pc(del / mer)} do que foi para o mercado. ` : ''}Cozinhar em casa mais dois dias por semana costuma ser o corte mais rápido. Cortando pela metade, sobram ${brl0(del / 2)} por mês.`]);
  const ass = t.cats.assinaturas || 0;
  if (ass > 0) L.push(['info', `${brl0(ass)} por mês em assinaturas e apps`, `São ${brl0(ass * 12)} por ano. Cancele o que você não usou nas últimas duas semanas; dá para assinar de novo quando quiser.`]);
  const pes = t.cats.pessoas || 0;
  if (pes > 0 && t.gastos && pes / t.gastos > .15) L.push(['info', `${brl0(pes)} em Pix para outras pessoas`, `É ${pc(pes / t.gastos)} dos gastos. Vale conferir esses Pix e trocar a categoria dos que foram compras ou contas, para as dicas ficarem mais certas.`]);
  const peq = t.it.filter(x => x.tipo === 'variavel' && x.cat !== 'invest' && x.valor <= 3000);
  if (peq.length >= 5) L.push(['info', `${peq.length} gastos pequenos somaram ${brl0(soma(peq))}`, 'Compras de até R$ 30 passam despercebidas, mas juntas pesam. Experimente um valor fixo por semana para elas.']);
  if (a.it.length) {
    let mc = null, md = 0;
    for (const [c, v] of Object.entries(t.cats)) { if (c === 'invest') continue; const d = v - (a.cats[c] || 0); if (d > md) { md = d; mc = c; } }
    if (mc && md >= 5000 && md >= (a.cats[mc] || 0) * .2) L.push(['alerta', `${nomeCat(mc)} subiu ${brl0(md)} em relação a ${nomeMes(pm)}`, 'Foi o que mais cresceu de um mês para o outro. Veja se foi algo pontual ou se está virando hábito.']);
  }
  if (ym === ymHoje()) {
    const d = new Date().getDate(), D = diasMes(ym);
    if (d >= 5 && d < D && t.variavel > 0) {
      const p = Math.round(t.variavel * D / d), resta = E - t.fixo - t.recorrente - t.guardado - p;
      L.push([E && resta < 0 ? 'alerta' : 'info', `No ritmo atual, os variáveis fecham o mês em ${brl0(p)}`, `Até o dia ${d} foram ${brl0(t.variavel)}.` + (E ? (resta < 0 ? ` Nesse ritmo vão faltar ${brl0(-resta)}: segure os próximos gastos.` : ` Nesse ritmo devem sobrar uns ${brl0(resta)}.`) : '')]);
    }
  }
  const ap = contasAbertas(t, ym);
  if (ap.length) L.push(['info', ap.length > 1 ? `${ap.length} contas ainda não marcadas como pagas` : '1 conta ainda não marcada como paga', `Somam ${brl0(soma(ap))}. Toque no círculo ao lado de cada conta quando pagar.`]);
  if (E && !t.guardado) L.push(['info', 'Nada guardado ainda este mês', `Guardar assim que o dinheiro entra funciona melhor do que esperar sobrar. Com a meta de ${meta}%, seriam ${brl0(E * meta / 100)}.` + (t.gastos ? ` Uma reserva de emergência costuma cobrir de 3 a 6 meses de gastos: no seu caso, uns ${brl0(t.gastos * 3)} a ${brl0(t.gastos * 6)}.` : '')]);
  if (E && t.fut / E * 100 >= meta && t.sobra >= 0) L.push(['ok', `Meta de ${meta}% alcançada`, 'Bom mês. Se ainda houver sobra parada na conta, mande para a reserva antes de o mês virar.']);
  if (!L.length) L.push(['ok', 'Nada fora do lugar este mês', 'Continue anotando os gastos do dia a dia: quanto mais completo, melhores as dicas.']);
  return L;
}

function renderAnalise(t) {
  $('meta-v').textContent = S.cfg.meta + '%';
  const E = t.entrada, pm = addM(S.mes, -1), a = resumo(pm);
  const R = [['Essenciais', 'moradia, contas, mercado, transporte, saúde, cartão', t.grupos.ess, 50, 'max'], ['Estilo de vida', 'delivery, lazer, assinaturas, compras, Pix', t.grupos.estilo, 30, 'max'], ['Futuro', 'guardado + o que sobrou', t.fut, 20, 'min']];
  const regra = `<div class="card"><h2>Regra 50/30/20</h2><p class="muted" style="margin:4px 0 12px">Um guia bem conhecido: até 50% do que entra para o essencial, até 30% para o estilo de vida e pelo menos 20% para o futuro. O traço marca o ideal.</p>${E ? `<ul class="lst">${R.map(([n, d, v, ideal, tp]) => {
    const p = v / E * 100, ok = tp === 'max' ? p <= ideal : p >= ideal;
    return `<li class="br"><div class="t"><span><b>${n}</b><small>${d}</small></span><span class="v"><span class="num">${Math.round(p)}%</span><span class="dl${ok ? '' : ' up'}">${ok ? 'dentro do ideal' : tp === 'max' ? `acima de ${ideal}%` : `abaixo de ${ideal}%`}</span></span></div><span class="bar"><i style="width:${Math.min(p, 100).toFixed(1)}%"></i><em class="mk" style="left:${ideal}%"></em></span></li>`;
  }).join('')}</ul>` : '<p class="vz">Registre o faturamento do mês para comparar.</p>'}</div>`;
  const D = gerarDicas(S.mes);
  const dicas = `<div class="card"><h2 style="margin-bottom:12px">O que os números dizem</h2>${D.length ? `<ul class="lst dicas">${D.map(([tom, x, y]) => `<li class="${tom}"><span class="di" aria-hidden="true">${tom === 'alerta' ? '!' : tom === 'ok' ? '✓' : 'i'}</span><span><b>${esc(x)}</b><p>${esc(y)}</p></span></li>`).join('')}</ul>` : '<p class="vz">As dicas aparecem quando houver lançamentos no mês.</p>'}</div>`;
  const cs = Object.entries(t.cats).filter(([c]) => c !== 'invest').sort((x, y) => y[1] - x[1]), mx = cs[0]?.[1] || 1;
  const cats = `<div class="card"><h2>Para onde foi o dinheiro</h2><p class="muted" style="margin:4px 0 12px">${cs.length ? (a.it.length ? `Abaixo de cada valor, a diferença para ${nomeMes(pm)}.` : 'Todas as categorias do mês.') : ''}</p>${cs.length ? `<ul class="lst">${cs.map(([c, v]) => {
    let d = '';
    if (a.it.length) { const ant = a.cats[c] || 0, df = v - ant; d = !ant ? '<span class="dl">novo</span>' : df > 0 ? `<span class="dl up">+${brl0(df)}</span>` : df < 0 ? `<span class="dl">−${brl0(-df)}</span>` : '<span class="dl">igual</span>'; }
    return `<li class="br"><div class="t"><span><b>${esc(nomeCat(c))}</b><small>${t.gastos ? pc(v / t.gastos) + ' dos gastos' : ''}</small></span><span class="v"><span class="num">${brl0(v)}</span>${d}</span></div><span class="bar"><i style="width:${(v / mx * 100).toFixed(1)}%"></i></span></li>`;
  }).join('')}</ul>` : '<p class="vz">Sem gastos neste mês ainda.</p>'}</div>`;
  const rs = [0, 1, 2, 3, 4, 5].map(i => { const m = addM(S.mes, i - 5); return [m, resumo(m)]; });
  const hx = Math.max(1, ...rs.map(([, x]) => Math.max(x.entrada, x.gastos)));
  const com = rs.filter(([, x]) => x.it.length && x.entrada);
  const med = com.length ? com.reduce((s, [, x]) => s + x.sobra, 0) / com.length : null;
  const hist = `<div class="card"><div class="ch"><h2>Últimos 6 meses</h2>${med != null ? `<span class="num" style="font-weight:700">média ${med < 0 ? '−' : '+'}${brl0(Math.abs(med))}</span>` : ''}</div><p class="muted" style="margin:-4px 0 8px">À direita, quanto sobrou (+) ou faltou (−) em cada mês.</p><ul class="lst hist">${rs.map(([m, x]) => `<li class="${m === S.mes ? 'cur' : ''}"><span class="m">${cap(MES[+m.slice(5) - 1].slice(0, 3))}<small>${m.slice(0, 4)}</small></span><span>${x.it.length ? `<span class="hb"><em>faturou ${brl0(x.entrada)}</em><i style="width:${(x.entrada / hx * 100).toFixed(1)}%"></i></span><span class="hb s"><em>gastou ${brl0(x.gastos)}</em><i style="width:${(x.gastos / hx * 100).toFixed(1)}%"></i></span>` : '<span class="sem">sem lançamentos</span>'}</span><span class="v num">${x.it.length ? (x.sobra < 0 ? '−' : '+') + brl0(Math.abs(x.sobra)) : '—'}</span></li>`).join('')}</ul></div>`;
  $('analise-c').innerHTML = regra + dicas + cats + hist;
}

/* ---------- IA: análise do mês ---------- */
function normIA(r) {
  if (!r || typeof r !== 'object') return null;
  const s = x => typeof x === 'string' ? x.slice(0, 700) : '';
  const arr = a => Array.isArray(a) ? a.map(s).filter(Boolean).slice(0, 5) : [];
  return {
    resumo: s(r.resumo), situacao: ['boa', 'atencao', 'critica'].includes(r.situacao) ? r.situacao : 'atencao',
    positivos: arr(r.positivos), alertas: arr(r.alertas), desafio: s(r.desafio),
    dicas: (Array.isArray(r.dicas) ? r.dicas : []).slice(0, 6).map(d => ({ titulo: s(d?.titulo), como: s(d?.como), eco: Math.max(0, Number(d?.economia_mensal ?? d?.eco) || 0) })).filter(d => d.titulo)
  };
}
function analiseDoMes(ym) {
  const a = S.an.get(ym), b = S.anLocal.get(ym);
  if (!a) return b; if (!b) return a;
  return num(b.criado) > num(a.criado) ? b : a;
}
function renderIA(t) {
  const out = $('ia-out'), m = nomeMes(S.mes);
  renderUso();
  if (S.ia) return;
  const a = analiseDoMes(S.mes);
  $('ia-btn-t').textContent = (a ? 'Gerar nova análise de ' : 'Analisar ') + m;
  $('ia-btn').disabled = !S.iaOk || !t.it.length;
  $('ia-nota').textContent = S.iaOk ? 'A análise fica salva aqui, então dá para gerar uma vez e ler depois em qualquer aparelho.' : MSG_IA.sem_chave;
  if (!a) { out.innerHTML = `<div class="card"><p class="muted">${t.it.length ? `Ainda não há análise de ${m}. Você recebe um resumo do mês, o que está indo bem, o que pede atenção e recomendações de economia com valores.` : 'Registre os lançamentos do mês ou importe um extrato para pedir uma análise.'}</p></div>`; return; }
  const r = normIA(a.r);
  if (!r) { out.innerHTML = '<div class="card"><p>Não foi possível ler a análise salva. Gere uma nova.</p></div>'; return; }
  const q = new Date(num(a.criado)), b = obj(a.base);
  const velha = b.e !== t.entrada || b.g !== t.gastos || b.gu !== t.guardado || b.n !== t.it.length;
  const sit = { boa: 'Mês saudável', atencao: 'Pede atenção', critica: 'Situação crítica' }[r.situacao];
  const tot = r.dicas.reduce((s, d) => s + d.eco, 0);
  out.innerHTML = `<div class="card"><span class="sit sit-${r.situacao}">${sit}</span>${r.resumo ? `<p class="ia-res">${esc(r.resumo)}</p>` : ''}<p class="nota">Gerada em ${pad(q.getDate())}/${pad(q.getMonth() + 1)} às ${pad(q.getHours())}:${pad(q.getMinutes())}${velha ? '. Os lançamentos mudaram depois disso; gere de novo para atualizar.' : ''}</p><button type="button" class="lnk" data-a="rman">Apagar esta análise</button></div>
${r.dicas.length ? `<div class="card"><h2 style="margin-bottom:12px">Recomendações para economizar</h2><ul class="lst econ">${r.dicas.map(d => `<li><span><b>${esc(d.titulo)}</b><p>${esc(d.como)}</p></span><span class="ev num">${d.eco ? `${brl0(d.eco * 100)}<small>por mês</small>` : ''}</span></li>`).join('')}</ul>${tot ? `<p class="tot">Seguindo as recomendações: até <b class="num">${brl0(tot * 100)}</b> por mês, ou ${brl0(tot * 1200)} por ano.</p>` : ''}</div>` : ''}
${r.positivos.length ? `<div class="card"><h2>Está indo bem</h2><ul class="lst pts">${r.positivos.map(x => `<li><span class="di" aria-hidden="true">✓</span><span>${esc(x)}</span></li>`).join('')}</ul></div>` : ''}
${r.alertas.length ? `<div class="card"><h2>Pede atenção</h2><ul class="lst pts at">${r.alertas.map(x => `<li><span class="di" aria-hidden="true">!</span><span>${esc(x)}</span></li>`).join('')}</ul></div>` : ''}
${r.desafio ? `<div class="card desafio"><h2>Desafio para o próximo mês</h2><p>${esc(r.desafio)}</p></div>` : ''}`;
}
// Quanto a IA já custou no mês (só no login admin).
function renderUso() {
  const u = S.uso, el = $('ia-uso');
  el.hidden = S.usuario !== 'admin' || !u;
  if (el.hidden) return;
  const usd = v => 'US$ ' + Number(v || 0).toFixed(2).replace('.', ',');
  el.textContent = `Uso da IA em ${nomeMes(u.mes)}: ${u.analise} ${u.analise === 1 ? 'análise' : 'análises'} e ${u.extrato} ${u.extrato === 1 ? 'parte' : 'partes'} de extrato lidas. Gasto estimado: ${usd(u.dolares)}, de um limite de ${usd(u.limite)} por mês.`;
}
function apagarAnalise() {
  const ym = S.mes;
  S.anLocal.delete(ym);
  mudar([{ path: 'analises/' + ym, data: null }], `Análise de ${nomeMes(ym)} apagada.`);
}
function carregarUso() {
  if (S.usuario !== 'admin') return;
  api('/api/uso').then(u => { S.uso = u; if (S.view === 'ia') renderUso(); }).catch(() => {});
}
// Os números do mês que vão para a IA. As instruções ficam no servidor.
function dadosIA(ym) {
  const t = resumo(ym), r = v => (v / 100).toFixed(2);
  const cats = o => Object.entries(o.cats).sort((x, y) => y[1] - x[1]).map(([c, v]) => `${nomeCat(c)} ${r(v)}`).join('; ') || 'nenhum';
  const tot = (o, m) => `${cap(nomeMes(m))} de ${m.slice(0, 4)}: faturamento ${r(o.entrada)}, gastos fixos ${r(o.fixo)}, recorrentes ${r(o.recorrente)}, variáveis ${r(o.variavel)}, guardado ${r(o.guardado)}, sobra ${r(o.sobra)}. Por categoria: ${cats(o)}.`;
  const ant = [1, 2].map(k => addM(ym, -k)).map(m => [m, resumo(m)]).filter(([, o]) => o.it.length);
  const linhas = t.it.slice(0, 600).map(x => `${x.tipo} | ${String(x.desc).slice(0, 60)} | ${nomeCat(x.cat)} | ${r(x.valor)}${x.kind === 'rec' ? ' | todo mês' : ' | dia ' + x.dia}`).join('\n');
  const andamento = ym === ymHoje() ? `\nO mês ainda está em andamento: hoje é dia ${new Date().getDate()} de ${diasMes(ym)}.` : '';
  return `Meta de poupança: ${S.cfg.meta}% do faturamento.${andamento}

Mês analisado: ${tot(t, ym)}

Lançamentos do mês (tipo | descrição | categoria | valor | quando):
${linhas}

Meses anteriores: ${ant.length ? ant.map(([m, o]) => tot(o, m)).join('\n') : 'sem registros.'}`;
}
const MSG_IA = {
  sem_chave: 'A IA ainda não está ligada: falta cadastrar a chave da Anthropic no Cloudflare.',
  chave: 'A chave da Anthropic cadastrada no Cloudflare não funcionou. Confira se ela foi copiada inteira e se continua ativa.',
  sem_credito: 'Acabaram os créditos da conta da Anthropic. Adicione créditos no Console da Anthropic e tente de novo.',
  limite: 'A IA recebeu pedidos demais de uma vez. Espere um minuto e tente de novo.',
  cota: 'O limite de gasto com IA deste mês foi atingido. Ele volta no mês que vem.',
  ocupado: 'A IA está sobrecarregada agora. Tente de novo em alguns minutos.',
  conexao: 'O servidor não conseguiu falar com a IA. Tente de novo.',
  recusa: 'A IA não quis processar este conteúdo. Tente de novo.',
  grande: 'O texto ficou grande demais para a IA ler de uma vez.',
  rede: 'Sem conexão com a internet. Confira a rede e tente de novo.'
};
const msgIA = c => MSG_IA[c] || 'A IA não conseguiu responder desta vez. Tente de novo.';
// Erros que não adianta repetir na hora: param a leitura do extrato.
const parar = c => ['sem_chave', 'chave', 'sem_credito', 'cota', 'limite', 'ocupado', 'rede', 'sessao', 'cancelled'].includes(c);
async function analisar() {
  if (!S.iaOk || S.ia) return;
  const ym = S.mes, t = resumo(ym);
  if (!t.it.length) return;
  const ctl = new AbortController(), t0 = Date.now();
  S.ia = { ctl };
  $('ia-btn').disabled = true; $('ia-stop').hidden = false;
  const tick = () => { $('ia-out').innerHTML = `<div class="card"><p class="prog"><span class="spin"></span>Analisando os lançamentos de ${nomeMes(ym)}… ${Math.round((Date.now() - t0) / 1000)} s</p><p class="nota">Costuma levar de 30 segundos a 2 minutos.</p></div>`; };
  tick(); const iv = setInterval(tick, 1000);
  let msg = '';
  try {
    const n = normIA(await ia('analise', { dados: dadosIA(ym) }, ctl.signal));
    if (!n || (!n.resumo && !n.dicas.length)) throw { code: 'vazio' };
    const doc = { r: n, criado: Date.now(), base: { e: t.entrada, g: t.gastos, gu: t.guardado, n: t.it.length } };
    S.anLocal.set(ym, doc);
    if (!await mudar([{ path: 'analises/' + ym, data: doc }], null, false)) msg = 'A análise apareceu, mas não foi possível salvá-la agora.';
  } catch (e) {
    const c = e?.code;
    if (c === 'sem_chave') S.iaOk = false;
    if (c !== 'cancelled' && c !== 'sessao') msg = msgIA(c);
  } finally {
    clearInterval(iv); S.ia = null; $('ia-stop').hidden = true;
    carregarUso(); render();
    if (msg) toast(msg);
  }
}

/* ---------- importação de extrato em PDF ---------- */
// Leitor de PDF (pdf.js 3.11.174) servido pelo próprio site.
const carregar = src => new Promise((ok, err) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => err(new Error(src)); document.head.append(s); });
async function pdfjs() {
  if (!window.pdfjsLib) await carregar('/vendor/pdf.min.js');
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = '/vendor/pdf.worker.min.js';
  return window.pdfjsLib;
}
function linhasDe(items) {
  const its = items.filter(i => i.str && i.str.trim()).map(i => ({ s: i.str, x: i.transform[4], y: i.transform[5], w: i.width || 0 }));
  const L = [];
  for (const it of its) { const l = L.find(l => Math.abs(l.y - it.y) < 3); if (l) l.a.push(it); else L.push({ y: it.y, a: [it] }); }
  L.sort((a, b) => b.y - a.y);
  return L.map(l => {
    l.a.sort((a, b) => a.x - b.x);
    let s = '', fx = null;
    for (const it of l.a) { if (fx != null) { const gap = it.x - fx; s += gap > 12 ? ' | ' : gap > 1.5 ? ' ' : ''; } s += it.s; fx = it.x + it.w; }
    return s.replace(/\s+/g, ' ').trim();
  }).filter(Boolean).join('\n');
}
function fatiar(pags, max) {
  const out = []; let cur = '';
  const push = () => { if (cur.trim()) out.push(cur.trim()); cur = ''; };
  for (const p of pags) {
    if (p.length > max) { push(); let b = ''; for (const ln of p.split('\n')) { if (b.length + ln.length > max) { out.push(b.trim()); b = ''; } b += ln + '\n'; } if (b.trim()) out.push(b.trim()); continue; }
    if (cur.length + p.length > max) push();
    cur += p + '\n';
  }
  push();
  return out;
}
const TIPOS_IMP = ['entrada', 'fixo', 'recorrente', 'variavel', 'transf'];
function numBR(v) {
  if (typeof v === 'number') return v;
  let s = String(v ?? '').replace(/[^\d,.\-−]/g, '').replace('−', '-');
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  return parseFloat(s);
}
function normLinha(a) {
  if (!Array.isArray(a)) a = [a?.data, a?.desc ?? a?.descricao, a?.valor, a?.cat ?? a?.categoria, a?.tipo];
  const [data0, desc, valor, cat0, tipo0] = a;
  const m = String(data0 || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m || +m[2] < 1 || +m[2] > 12 || +m[3] < 1 || +m[3] > 31) return null;
  const v = numBR(valor);
  if (!Number.isFinite(v) || v === 0 || Math.abs(v) > 1e8) return null;
  const tipo = TIPOS_IMP.includes(tipo0) ? tipo0 : '';
  let tp = v > 0 ? 'entrada' : (['fixo', 'recorrente', 'variavel'].includes(tipo) ? tipo : 'variavel');
  let cat = String(cat0 || '');
  if (tp === 'entrada') { if (CAT[cat]?.g !== 'entrada') cat = 'outras'; } else if (!CAT[cat] || CAT[cat].g === 'entrada') cat = 'outros';
  return { id: novoId(), data: m[0], desc: String(desc || '').replace(/\s+/g, ' ').trim().slice(0, 80) || nomeCat(cat), valor: Math.round(Math.abs(v) * 100), tipo: tp, cat, transf: tipo === 'transf', sinal: v > 0 ? 1 : -1 };
}
async function extrair(texto, n, N, prof = 0) {
  try {
    const I = S.imp;
    const r = obj(await ia('extrato', { texto, n, N, titular: I.titular || '', ano: I.ano || '' }, I.ctl.signal));
    const tot = x => { const v = numBR(x); return Number.isFinite(v) && v > 0 ? Math.round(v * 100) : null; };
    return { titular: typeof r.titular === 'string' ? r.titular.trim().slice(0, 80) : '', periodo: typeof r.periodo === 'string' ? r.periodo.trim().slice(0, 60) : '', e: tot(r.entradas_total), s: tot(r.saidas_total), m: (Array.isArray(r.m) ? r.m : []).map(normLinha).filter(Boolean) };
  } catch (e) {
    if (e?.code === 'grande' && prof < 2 && texto.length > 1200) {
      const L = texto.split('\n'), h = Math.ceil(L.length / 2);
      const a = await extrair(L.slice(0, h).join('\n'), n, N, prof + 1), b = await extrair(L.slice(h).join('\n'), n, N, prof + 1);
      return { ...a, titular: a.titular || b.titular, e: a.e ?? b.e, s: a.s ?? b.s, m: [...a.m, ...b.m] };
    }
    throw e;
  }
}
function folha(on) { document.body.style.overflow = on ? 'hidden' : ''; document.body.classList.toggle('folha', on); if (on) { $('toast').hidden = true; desfazer = null; } }
function abrirImp() {
  if (S.aberto) fechar();
  opener = document.activeElement;
  S.impAberto = true; $('imp').hidden = false; folha(true);
  requestAnimationFrame(() => $('imp').classList.add('on'));
  if (!S.imp || S.imp.etapa === 'feito') S.imp = { etapa: 'escolher' };
  renderImp();
}
function fecharImp() {
  if (!S.impAberto) return;
  const I = S.imp;
  if (I && (I.etapa === 'lendo')) { I.cancel = true; I.ctl?.abort(); S.imp = { etapa: 'escolher' }; }
  S.impAberto = false; $('imp').classList.remove('on'); $('imp').hidden = true; folha(false);
  opener?.focus?.({ preventScroll: true });
}
function impErro(msg, retomar) { const I = S.imp; I.etapa = 'erro'; I.erro = msg; I.retomar = !!retomar; renderImp(); }
function progImp(msg, pct, sub) { const I = S.imp; I.msg = msg; I.pct = pct; if (sub != null) I.sub = sub; if (I.etapa === 'lendo') renderImp(); }
async function lerPdf(senha) {
  const I = S.imp;
  I.etapa = 'lendo'; I.ctl = new AbortController(); I.cancel = false;
  progImp('Abrindo o PDF…', 3, 'Preparando o leitor de PDF.');
  let lib;
  try { lib = await pdfjs(); } catch { return impErro('Não foi possível carregar o leitor de PDF. Confira a conexão e tente de novo.'); }
  let doc;
  try { doc = await lib.getDocument({ data: I.buf.slice(), password: senha || undefined, isEvalSupported: false, disableFontFace: true, useSystemFonts: false }).promise; }
  catch (e) {
    if (e?.name === 'PasswordException') { I.etapa = 'senha'; I.senhaErrada = e.code === 2; renderImp(); return; }
    return impErro('Não foi possível abrir este arquivo. Confira se é o PDF do extrato.');
  }
  const pags = [];
  for (let p = 1; p <= doc.numPages; p++) {
    if (I.cancel) return;
    try { const pg = await doc.getPage(p); pags.push(linhasDe((await pg.getTextContent()).items)); } catch { pags.push(''); }
    progImp(`Lendo o PDF: página ${p} de ${doc.numPages}`, 3 + p / doc.numPages * 17);
  }
  const txt = pags.join('\n');
  if (txt.replace(/\s/g, '').length < 60) return impErro('Este PDF não tem texto para ler: parece foto ou documento escaneado. Baixe o extrato em PDF direto do app ou do site do banco.');
  I.paginas = doc.numPages;
  const anos = txt.match(/\b20\d\d\b/g); I.ano = anos ? anos.sort((a, b) => anos.filter(x => x === b).length - anos.filter(x => x === a).length)[0] : '';
  I.partes = fatiar(pags, 7000).map(t => ({ t, ok: false }));
  await processarPartes();
}
async function processarPartes() {
  const I = S.imp, N = I.partes.length;
  I.etapa = 'lendo'; I.ctl = new AbortController(); I.cancel = false; I.parar = null;
  const run = async p => {
    if (I.cancel || I.parar) return;
    try {
      const r = await extrair(p.t, I.partes.indexOf(p) + 1, N);
      p.rows = r.m; p.ok = true; p.erro = null;
      if (r.titular && !I.titular) I.titular = r.titular;
      if (r.periodo && !I.periodo) I.periodo = r.periodo;
      if (r.e != null && I.totE == null) I.totE = r.e;
      if (r.s != null && I.totS == null) I.totS = r.s;
    } catch (e) { p.erro = e?.code || 'erro'; if (parar(p.erro)) I.parar = p.erro; }
    const feitas = I.partes.filter(x => x.ok).length;
    progImp(`Organizando com IA: parte ${Math.min(feitas + 1, N)} de ${N}`, 20 + feitas / N * 75);
  };
  progImp(`Organizando com IA: parte ${I.partes.filter(x => x.ok).length + 1} de ${N}`, 20, `${I.paginas} páginas. A IA separa entradas e saídas e escolhe a categoria de cada movimentação.`);
  const pend = I.partes.filter(p => !p.ok);
  if (pend.length && !I.titular) await run(pend.shift());
  let i = 0;
  const w = async () => { while (i < pend.length && !I.cancel && !I.parar) await run(pend[i++]); };
  await Promise.all([w(), w(), w(), w()]);
  carregarUso();
  if (I.cancel || S.imp !== I) return;
  const falta = I.partes.filter(p => !p.ok);
  if (falta.length) { if (I.parar === 'sessao') return; return impErro(`${msgIA(I.parar || falta[0].erro)} ${N - falta.length} de ${N} partes foram lidas; dá para continuar de onde parou.`, true); }
  await montarRevisao();
}
const palavras = s => new Set(semAcento(s).split(/[^a-z0-9]+/).filter(w => w.length >= 4));
async function montarRevisao() {
  const I = S.imp;
  const rows = I.partes.flatMap(p => p.rows || []);
  if (!rows.length) return impErro('Não encontrei movimentações neste PDF. Confira se é o extrato de movimentações (e não só o resumo).');
  const nomes = semAcento(I.titular).split(/\s+/).filter(w => w.length > 2).slice(0, 2);
  if (nomes.length === 2) for (const r of rows) { const d = semAcento(r.desc); if (nomes.every(n => d.includes(n))) r.transf = true; }
  const yms = [...new Set(rows.map(r => r.data.slice(0, 7)))].sort();
  progImp('Comparando com o que já está salvo…', 97);
  await sincronizar();
  if (S.imp !== I || I.cancel) return;
  const cnt = new Map();
  for (const ym of yms) for (const x of itensDoMes(ym)) if (x.kind !== 'rec') { const k = x.data + '|' + x.valor; cnt.set(k, (cnt.get(k) || 0) + 1); }
  const usados = new Set();
  for (const r of rows) {
    r.motivo = '';
    if (r.transf) r.motivo = 'transf';
    else {
      const k = r.data + '|' + r.valor;
      if (cnt.get(k) > 0) { cnt.set(k, cnt.get(k) - 1); r.motivo = 'dup'; }
      else if (r.tipo !== 'entrada') {
        const ym = r.data.slice(0, 7), pw = palavras(r.desc);
        const rc = itensDoMes(ym).find(x => x.kind === 'rec' && x.tipo !== 'entrada' && !usados.has(x.id + ym) && Math.abs(x.valor - r.valor) <= Math.max(200, x.valor * .03) && (x.cat === r.cat || [...palavras(x.desc)].some(w => pw.has(w))));
        if (rc) { usados.add(rc.id + ym); r.motivo = 'rec'; r.rec = rc.id; r.recNome = rc.desc; }
      }
    }
    r.inc = !r.motivo;
  }
  rows.sort((a, b) => a.data < b.data ? -1 : a.data > b.data ? 1 : 0);
  I.rows = rows; I.abertos = new Set(); I.etapa = 'revisar';
  renderImp();
}
const FORA = { transf: ['Transferências entre suas contas', 'Pix do titular para ele mesmo e resgates. Não são gastos nem faturamento.'], dup: ['Já registradas antes', 'Mesmo dia e mesmo valor de um lançamento que já está salvo.'], rec: ['Contas já cadastradas', 'Batem com uma conta fixa ou recorrente. Ao importar, ela é marcada como paga.'] };
function gruposImp(I) {
  const g = new Map();
  for (const [i, r] of I.rows.entries()) {
    const k = r.motivo ? 'f-' + r.motivo : (r.tipo === 'entrada' ? 'e-' : 's-') + r.cat;
    if (!g.has(k)) g.set(k, []);
    g.get(k).push(i);
  }
  const tot = k => g.get(k).reduce((s, i) => s + I.rows[i].valor, 0);
  const ks = [...g.keys()];
  return [...ks.filter(k => k[0] === 'e').sort((a, b) => tot(b) - tot(a)), ...ks.filter(k => k[0] === 's').sort((a, b) => tot(b) - tot(a)), ...ks.filter(k => k[0] === 'f')].map(k => [k, g.get(k)]);
}
function linhaImp(I, i) {
  const r = I.rows[i], e = r.tipo === 'entrada';
  const motivo = r.motivo === 'rec' ? ` · parece ser ${esc(r.recNome)}` : '';
  return `<li class="ir${r.inc ? '' : ' off'}"><label><input type="checkbox" data-ii="${i}" ${r.inc ? 'checked' : ''} aria-label="Importar ${esc(r.desc)}"></label><span class="rm"><b>${esc(r.desc)}</b><small>${dataBR(r.data)}${motivo}</small></span><span class="num" style="font-weight:700">${e ? '+' : '−'}${brl(r.valor)}</span>${r.motivo ? '' : `<span class="sels"><select data-ic="${i}" aria-label="Categoria">${opcoesCat(e, r.cat)}</select>${e ? '<span></span>' : `<select data-it="${i}" aria-label="Tipo">${['fixo', 'recorrente', 'variavel'].map(t => `<option value="${t}"${t === r.tipo ? ' selected' : ''}>${{ fixo: 'Fixo', recorrente: 'Recorrente', variavel: 'Variável' }[t]}</option>`).join('')}</select>`}</span>`}</li>`;
}
function renderImp() {
  const I = S.imp || { etapa: 'escolher' }, c = $('imp-c');
  const painel = c.closest('.painel'), st = painel.scrollTop;
  if (I.etapa === 'escolher') {
    c.innerHTML = `<p>Envie o PDF de movimentações que o app do banco gera. A IA lê tudo, separa o que entrou e o que saiu, coloca cada movimentação numa categoria e deixa de fora as transferências entre as contas do próprio titular. Antes de salvar, você confere.</p>
<label class="pri" for="imp-file" style="margin-top:18px">Escolher o PDF do extrato</label>
<p class="nota">No iPhone: no app do banco, gere o extrato em PDF, toque em Compartilhar e em Salvar em Arquivos; depois escolha o arquivo aqui.</p>
<p class="nota">Funciona com o PDF que o banco gera (com texto). Foto ou documento escaneado não funciona. O PDF não fica salvo, só as movimentações importadas. Um extrato grande leva alguns minutos.</p>
${S.iaOk ? '' : `<p class="erro">${MSG_IA.sem_chave}</p>`}`;
  } else if (I.etapa === 'senha') {
    c.innerHTML = `<p>${I.senhaErrada ? 'Senha incorreta. Tente de novo.' : 'Este PDF tem senha. Muitos bancos usam parte do CPF; confira no app do banco.'}</p>
<div class="campos" style="margin-top:14px"><label><span>Senha do PDF</span><input id="imp-senha" type="password" autocomplete="off"></label></div>
<button class="pri" type="button" data-a="impsenha" style="margin-top:14px">Abrir PDF</button>`;
    setTimeout(() => $('imp-senha')?.focus(), 50);
  } else if (I.etapa === 'lendo') {
    c.innerHTML = `<p class="prog"><span class="spin"></span>${esc(I.msg || '')}</p><div class="pbar"><i style="width:${(I.pct || 0).toFixed(1)}%"></i></div><p class="nota">${esc(I.sub || '')}</p><button class="sec2" type="button" data-a="impparar">Parar</button>`;
  } else if (I.etapa === 'erro') {
    c.innerHTML = `<p>${esc(I.erro)}</p>${I.retomar ? '<button class="pri" type="button" data-a="impcont" style="margin-top:16px">Continuar de onde parou</button>' : ''}<label class="${I.retomar ? 'sec2' : 'pri'}" for="imp-file" style="margin-top:${I.retomar ? 10 : 16}px">Escolher outro PDF</label>`;
  } else if (I.etapa === 'revisar') {
    const rows = I.rows, inc = rows.filter(r => r.inc), ent = inc.filter(r => r.tipo === 'entrada'), sai = inc.filter(r => r.tipo !== 'entrada');
    const sE = rows.filter(r => r.sinal > 0).reduce((s, r) => s + r.valor, 0), sS = rows.filter(r => r.sinal < 0).reduce((s, r) => s + r.valor, 0);
    const d0 = rows[0].data, d1 = rows[rows.length - 1].data;
    const confs = [];
    if (I.totE != null) confs.push(['Entradas', sE, I.totE]);
    if (I.totS != null) confs.push(['Saídas', sS, I.totS]);
    const ruim = confs.some(([, a, b]) => Math.abs(a - b) > Math.max(100, b * .005));
    const meses = [...new Set(inc.map(r => r.data.slice(0, 7)))].sort().map(m => `${nomeMes(m)}: ${inc.filter(r => r.data.startsWith(m)).length}`).join(' · ');
    c.innerHTML = `<p><b>${rows.length} movimentações encontradas</b>, de ${dataBR(d0)}/${d0.slice(0, 4)} a ${dataBR(d1)}/${d1.slice(0, 4)}${I.titular ? `, conta de ${esc(I.titular)}` : ''}.</p>
<div class="istat"><div><span>Faturamento</span><b class="num">${brl0(ent.reduce((s, r) => s + r.valor, 0))}</b><span>${ent.length} entradas</span></div><div><span>Gastos</span><b class="num">${brl0(sai.reduce((s, r) => s + r.valor, 0))}</b><span>${sai.length} saídas</span></div></div>
${confs.length ? `<p class="conf${ruim ? ' ruim' : ''}">${ruim ? 'Atenção: os totais lidos não batem com o resumo do extrato. Algumas linhas podem ter ficado de fora; confira antes de importar.' : 'Conferido com o resumo do extrato: os totais batem (contando também as transferências, que ficam de fora).'}<br>${confs.map(([n, a, b]) => `${n}: lidas ${brl(a)} de ${brl(b)}`).join(' · ')}</p>` : ''}
<p class="nota">${meses ? `Vai para ${meses}. ` : ''}Toque numa categoria para conferir, trocar a categoria ou desmarcar o que não quer importar.</p>
<div style="margin-top:8px">${gruposImp(I).map(([k, idx]) => {
      const fora = k[0] === 'f', nome = fora ? FORA[k.slice(2)][0] : nomeCat(k.slice(2)), tot = idx.reduce((s, i) => s + I.rows[i].valor, 0), nInc = idx.filter(i => I.rows[i].inc).length, ab = I.abertos.has(k);
      return `${fora && k === gruposImp(I).find(([kk]) => kk[0] === 'f')?.[0] ? '<p class="gt">Fora da importação</p>' : ''}<details class="ig" data-g="${k}"${ab ? ' open' : ''}><summary>${fora ? `<span class="ico">${sv(k === 'f-transf' ? IC.troca : IC.copia)}</span>` : icone(k.slice(2))}<span class="rm"><b>${esc(nome)}</b><small>${idx.length} ${idx.length > 1 ? 'movimentações' : 'movimentação'}${nInc !== (fora ? 0 : idx.length) ? ` · ${nInc} para importar` : ''}</small></span><span class="num" style="font-weight:700">${brl0(tot)}</span></summary>${fora ? `<p class="nota" style="margin:0 0 6px">${FORA[k.slice(2)][1]}</p>` : ''}${ab ? `<ul class="lst">${idx.map(i => linhaImp(I, i)).join('')}</ul>` : ''}</details>`;
    }).join('')}</div>
<button class="sec2" type="button" data-a="impdescartar" style="margin-top:18px">Descartar e escolher outro PDF</button>
<div class="impfoot"><button class="pri" type="button" data-a="impsalvar"${inc.length ? '' : ' disabled'}>Importar ${inc.length} ${inc.length === 1 ? 'movimentação' : 'movimentações'}</button></div>`;
  } else if (I.etapa === 'salvando') {
    c.innerHTML = '<p class="prog"><span class="spin"></span>Salvando as movimentações…</p>';
  } else if (I.etapa === 'feito') {
    const m = I.mesPrincipal;
    c.innerHTML = `<p style="font-size:18px"><b>Pronto: ${I.salvas} movimentações importadas.</b></p><p class="nota">${esc(I.resumoFeito)}</p>
<button class="pri" type="button" data-a="impia" style="margin-top:18px">${sv('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>')}Analisar ${nomeMes(m)} com IA</button>
<button class="sec2" type="button" data-a="impver">Ver os lançamentos de ${nomeMes(m)}</button>`;
  }
  painel.scrollTop = I.etapa === 'revisar' ? st : 0;
}
async function salvarImp() {
  const I = S.imp, inc = I.rows.filter(r => r.inc);
  if (!inc.length) return;
  const por = new Map();
  for (const r of inc) { const ym = r.data.slice(0, 7); if (!por.has(ym)) por.set(ym, []); por.get(ym).push(r); }
  const ops = [], lid = novoId(), criado = Date.now();
  for (const [ym, rs] of por) {
    for (let k = 0; k * 600 < rs.length; k++) ops.push({ path: `meses/${ym}/lotes/${lid}${k ? '-' + k : ''}`, data: { origem: 'extrato', criado, itens: rs.slice(k * 600, k * 600 + 600).map(r => ({ id: r.id, tipo: r.tipo, desc: r.desc, cat: r.cat, valor: r.valor, data: r.data })) } });
  }
  const recs = new Map();
  for (const r of I.rows) if (r.motivo === 'rec' && !r.inc && S.rec.has(r.rec)) { const n = recs.get(r.rec) || clone(S.rec.get(r.rec)); n.ajustes = obj(n.ajustes); const ym = r.data.slice(0, 7); n.ajustes[ym] = { ...obj(n.ajustes[ym]), pago: true }; recs.set(r.rec, n); }
  for (const [id, n] of recs) ops.push({ path: 'recorrentes/' + id, data: n });
  I.etapa = 'salvando'; renderImp();
  const ok = await mudar(ops, `${inc.length} movimentações importadas.`);
  if (!ok) { I.etapa = 'revisar'; renderImp(); return; }
  const cont = [...por].sort((a, b) => b[1].length - a[1].length);
  I.mesPrincipal = cont[0][0]; I.salvas = inc.length;
  I.resumoFeito = cont.map(([m, rs]) => `${cap(nomeMes(m))}: ${rs.length}`).join(' · ') + (recs.size ? `. ${recs.size} ${recs.size > 1 ? 'contas cadastradas foram marcadas como pagas' : 'conta cadastrada foi marcada como paga'}.` : '.');
  I.etapa = 'feito'; I.buf = null; renderImp();
}
$('imp-file').addEventListener('change', async e => {
  const f = e.target.files?.[0]; e.target.value = '';
  if (!f) return;
  if (!S.iaOk) { S.imp = { etapa: 'erro', erro: MSG_IA.sem_chave }; renderImp(); return; }
  if (f.size > 30 * 1024 * 1024) { S.imp = { etapa: 'erro', erro: 'Este arquivo passa de 30 MB. Gere um extrato de um período menor.' }; renderImp(); return; }
  S.imp = { etapa: 'lendo', nome: f.name, buf: new Uint8Array(await f.arrayBuffer()) };
  lerPdf();
});
$('imp-c').addEventListener('toggle', e => {
  const d = e.target; if (!d.matches?.('details.ig')) return;
  const I = S.imp, k = d.dataset.g;
  if (d.open) { I.abertos.add(k); if (!d.querySelector('ul')) { const idx = gruposImp(I).find(([kk]) => kk === k)?.[1] || []; d.insertAdjacentHTML('beforeend', `<ul class="lst">${idx.map(i => linhaImp(I, i)).join('')}</ul>`); } }
  else I.abertos.delete(k);
}, true);
$('imp-c').addEventListener('change', e => {
  const I = S.imp, t = e.target;
  if (t.dataset.ii != null) { I.rows[+t.dataset.ii].inc = t.checked; renderImp(); }
  else if (t.dataset.ic != null) { const r = I.rows[+t.dataset.ic]; r.cat = t.value; I.abertos.add((r.tipo === 'entrada' ? 'e-' : 's-') + r.cat); renderImp(); }
  else if (t.dataset.it != null) { I.rows[+t.dataset.it].tipo = t.value; }
});

/* ---------- dados no servidor ---------- */
// Cópia local de todos os documentos. A página relê do servidor só o que mudou (a cada 15 s, ao voltar para o app
// e depois de cada gravação). Gravar aparece na hora na tela e segue numa fila, uma gravação por vez.
const docs = new Map(), pendentes = new Map();
let versao = 0, lendo = null, denovo = false, filaGrav = Promise.resolve();
function derivar() {
  const rec = new Map(), meses = new Map(), an = new Map();
  for (const [p, d] of docs) {
    const s = p.split('/');
    if (s[0] === 'recorrentes') rec.set(s[1], d);
    else if (s[0] === 'meses' && (s[2] === 'itens' || s[2] === 'lotes')) { let m = meses.get(s[1]); if (!m) meses.set(s[1], m = { itens: new Map(), lotes: new Map() }); m[s[2]].set(s[3], d); }
    else if (s[0] === 'analises') an.set(s[1], d);
    else if (p === 'config/geral' && !metaPendente) { const m = Number(d?.meta); if (Number.isFinite(m) && m >= 0 && m <= 90) S.cfg.meta = Math.round(m); }
  }
  S.rec = rec; S.meses = meses; S.an = an;
  agendar();
}
function aplicar(lista, full) {
  if (full) for (const p of [...docs.keys()]) if (!pendentes.has(p)) docs.delete(p);
  for (const [p, d] of lista) { if (pendentes.has(p)) continue; if (d == null) docs.delete(p); else docs.set(p, d); }
  derivar();
}
function sincronizar() {
  if (!S.logado) return Promise.resolve();
  if (lendo) { denovo = true; return lendo; }
  lendo = (async () => {
    do {
      denovo = false;
      try {
        const r = await api('/api/docs?desde=' + versao);
        if (!S.logado) return;
        aplicar(r.docs, r.full); versao = r.ver;
        S.pronto = true; estado('Salvo automaticamente');
      } catch (e) {
        if (e.code !== 'sessao') { estado(navigator.onLine === false ? 'Sem internet' : 'Sem conexão; tentando de novo'); if (!S.pronto) setTimeout(sincronizar, 4000); }
        return;
      }
    } while (denovo);
  })().finally(() => { lendo = null; });
  return lendo;
}
setInterval(() => { if (document.visibilityState === 'visible') sincronizar(); }, 15000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') aoVoltar(); });
addEventListener('online', () => sincronizar());
addEventListener('pageshow', e => { if (e.persisted) aoVoltar(); });

/* ---------- versão nova ---------- */
// Cada publicação tem um número de versão, que vem em toda resposta do servidor. Quando ele muda, o app recarrega
// sozinho na próxima vez que a pessoa voltar para ele, desde que não haja nada pela metade (gravação, lançamento
// aberto, extrato sendo lido, análise da IA ou senha digitada).
let versaoApp = '', versaoNova = false, voltouEm = 0;
function notarVersao(v) {
  if (!v) return;
  if (!versaoApp) versaoApp = v;
  else if (v !== versaoApp) { versaoNova = true; talvezRecarregar(); }
}
function talvezRecarregar() {
  if (!versaoNova || document.visibilityState !== 'visible' || Date.now() - voltouEm > 15000) return;
  if (S.aberto || S.impAberto || S.ia || pendentes.size || (!S.logado && $('lg-pass').value) || $('lg-fid-bt').disabled || document.querySelector('[data-a=fidon]')?.disabled) return;
  location.reload();
}
function aoVoltar() {
  voltouEm = Date.now();
  if (S.logado) sincronizar(); else api('/api/versao').catch(() => {});
}

const atual = path => clone(docs.has(path) ? docs.get(path) : null);
function erroGravar(e) {
  toast(e?.code === 'rede' ? 'Sem internet: nada foi salvo. Confira a conexão e tente de novo.' : e?.code === 'grande' ? 'Grande demais para salvar de uma vez.' : 'Não deu para salvar agora. Tente de novo.');
}
// Grava várias mudanças juntas (ou todas, ou nenhuma). Devolve true quando o servidor confirmou.
function mudar(ops, msg, desfazivel = true) {
  if (!S.logado || !ops.length) return Promise.resolve(false);
  const antes = ops.map(o => ({ path: o.path, data: atual(o.path) }));
  for (const o of ops) {
    pendentes.set(o.path, (pendentes.get(o.path) || 0) + 1);
    if (o.data == null) docs.delete(o.path); else docs.set(o.path, clone(o.data));
  }
  derivar();
  const corpo = { ops: ops.map(o => ({ p: o.path, d: o.data == null ? null : o.data })) };
  const envio = filaGrav.then(() => api('/api/docs', { body: corpo }).then(() => true, e => e));
  filaGrav = envio;
  return envio.then(res => {
    for (const o of ops) { const n = (pendentes.get(o.path) || 1) - 1; if (n > 0) pendentes.set(o.path, n); else pendentes.delete(o.path); }
    if (res !== true) {
      // Não salvou: volta a tela ao que era e relê tudo do servidor.
      for (const a of antes) if (!pendentes.has(a.path)) { if (a.data == null) docs.delete(a.path); else docs.set(a.path, a.data); }
      derivar(); versao = 0; sincronizar();
      if (res?.code !== 'sessao') erroGravar(res);
      return false;
    }
    sincronizar();
    if (msg) toast(msg, desfazivel ? () => mudar(antes, 'Desfeito.', false) : null);
    return true;
  });
}
function estado(txt) { $('estado').textContent = txt; }

/* ---------- formulário ---------- */
const tipoSel = () => document.querySelector('input[name=tipo]:checked')?.value || 'variavel';
const repete = () => { const tp = tipoSel(); return tp === 'fixo' || tp === 'recorrente' || (tp === 'entrada' && $('f-repete').checked); };
const dataPadrao = () => S.mes === ymHoje() ? hoje() : S.mes + '-01';
function preencherCats(tp) {
  const sel = $('f-cat'), antes = sel.value;
  sel.innerHTML = opcoesCat(tp === 'entrada');
  sel.value = catTocada && [...sel.options].some(o => o.value === antes) ? antes : TIPOS[tp].cat;
}
function rotData() { $('l-data').textContent = repete() ? (S.edit?.kind === 'rec' ? 'Dia do mês' : 'Começa em (o dia vira o vencimento)') : 'Data'; }
function aoMudarTipo() {
  const tp = tipoSel();
  $('f-dica').textContent = TIPOS[tp].dica;
  preencherCats(tp);
  $('w-repete').hidden = tp !== 'entrada';
  rotData();
}
function rotExcluir() {
  if (S.edit?.kind !== 'rec') { $('f-del').textContent = 'Excluir lançamento'; return; }
  $('f-del').textContent = $('s-mes').checked ? `Excluir só de ${nomeMes(S.mes)}` : `Excluir de ${nomeMes(S.mes)} em diante`;
}
function parseValor(s) {
  s = String(s).replace(/[R$\s]/g, '');
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  const n = parseFloat(s);
  return Number.isFinite(n) && n > 0 && n < 1e9 ? Math.round(n * 100) : null;
}
function limparForm() {
  $('f-valor').value = ''; $('f-desc').value = ''; $('f-erro').textContent = '';
  catTocada = false; preencherCats(tipoSel());
}
function abrir() {
  opener = document.activeElement;
  S.aberto = true; $('sheet').hidden = false; $('novo').scrollTop = 0; folha(true);
  $('f-imp').hidden = !!S.edit;
  requestAnimationFrame(() => $('sheet').classList.add('on'));
  if (!S.edit) setTimeout(() => $('f-valor').focus({ preventScroll: true }), 60);
}
function fechar() {
  if (!S.aberto) return;
  S.aberto = false; $('sheet').classList.remove('on'); $('sheet').hidden = true; folha(false);
  if (S.edit) sairEdicao();
  opener?.focus?.({ preventScroll: true });
}
function novo() { if (S.edit) sairEdicao(); $('f-data').value = dataPadrao(); abrir(); }
function entrarEdicao(k) {
  const p = k.split(':'), kind = p[0];
  const x = itensDoMes(S.mes).find(i => chave(i) === k);
  if (!x) return;
  S.edit = kind === 'rec' ? { kind, id: p[1] } : kind === 'lote' ? { kind, ym: p[1], lid: p[2], id: p[3] } : { kind, ym: p[1], id: p[2] };
  $('t-' + x.tipo).checked = true;
  catTocada = true;
  $('f-dica').textContent = TIPOS[x.tipo].dica; $('w-repete').hidden = x.tipo !== 'entrada';
  preencherCats(x.tipo); $('f-cat').value = x.cat;
  $('f-valor').value = (x.valor / 100).toFixed(2).replace('.', ',');
  $('f-desc').value = x.desc;
  $('f-data').value = kind === 'rec' ? `${S.mes}-${pad(x.dia)}` : x.data;
  $('f-repete').checked = kind === 'rec';
  $('w-escopo').hidden = kind !== 'rec';
  if (kind === 'rec') $(x.tipo === 'recorrente' ? 's-mes' : 's-diante').checked = true;
  $('f-tit').textContent = 'Editar lançamento';
  $('f-ok').textContent = 'Salvar alteração';
  $('f-del').hidden = false; $('f-del2').hidden = false; $('f-erro').textContent = '';
  rotData(); rotExcluir();
  abrir();
}
function sairEdicao() {
  S.edit = null;
  $('f-tit').textContent = 'Novo lançamento'; $('f-ok').textContent = 'Adicionar';
  $('f-del').hidden = true; $('f-del2').hidden = true; $('w-escopo').hidden = true;
  $('f-data').value = dataPadrao(); $('f-repete').checked = false;
  limparForm(); aoMudarTipo();
}
const docMes = v => ({ tipo: v.tipo, desc: v.desc, cat: v.cat, valor: v.valor, data: v.data, criado: Date.now() });
const docRec = (v, inicio) => ({ tipo: v.tipo, desc: v.desc, cat: v.cat, valor: v.valor, dia: +v.data.slice(8, 10), inicio, fim: null, ajustes: {}, criado: Date.now() });
const semValor = (aj, desde) => { const o = {}; for (const [k, a] of Object.entries(obj(aj))) { if (k < desde) continue; const n = { ...obj(a) }; delete n.valor; if (Object.keys(n).length) o[k] = n; } return o; };
const so = (aj, f) => Object.fromEntries(Object.entries(obj(aj)).filter(([k]) => f(k)));
function semItemDoLote(e) {
  const doc = S.meses.get(e.ym)?.lotes.get(e.lid); if (!doc) return null;
  const n = clone(doc); n.itens = Array.isArray(n.itens) ? n.itens : [];
  const i = n.itens.findIndex(x => x?.id === e.id); if (i < 0) return null;
  return { n, i, path: `meses/${e.ym}/lotes/${e.lid}` };
}

async function adicionar(v) {
  const id = novoId();
  if (v.repete) return mudar([{ path: 'recorrentes/' + id, data: docRec(v, v.data.slice(0, 7)) }], `Salvo: ${v.desc}. Aparece todo mês a partir de ${nomeMes(v.data.slice(0, 7))}.`);
  const ym = v.data.slice(0, 7);
  return mudar([{ path: `meses/${ym}/itens/${id}`, data: docMes(v) }], `Salvo: ${v.desc}, ${brl(v.valor)}${ym !== S.mes ? ' em ' + nomeMes(ym) : ''}.`);
}
async function salvarEdicao(v) {
  const e = S.edit, ym = S.mes;
  if (e.kind === 'lote') {
    const L = semItemDoLote(e); if (!L) return true;
    const nym = v.data.slice(0, 7);
    if (!v.repete && nym === e.ym) { L.n.itens[L.i] = { ...L.n.itens[L.i], tipo: v.tipo, desc: v.desc, cat: v.cat, valor: v.valor, data: v.data }; return mudar([{ path: L.path, data: L.n }], 'Alteração salva.'); }
    L.n.itens.splice(L.i, 1);
    const ops = [{ path: L.path, data: L.n.itens.length ? L.n : null }];
    if (v.repete) ops.push({ path: 'recorrentes/' + novoId(), data: docRec(v, nym) }); else { ops.push({ path: `meses/${nym}/itens/${novoId()}`, data: docMes(v) }); }
    return mudar(ops, v.repete ? 'Alterado: agora repete todo mês.' : `Alteração salva. Movido para ${nomeMes(nym)}.`);
  }
  if (e.kind === 'mes') {
    const old = S.meses.get(e.ym)?.itens.get(e.id), oldP = `meses/${e.ym}/itens/${e.id}`;
    if (!old) return true;
    if (v.repete) return mudar([{ path: oldP, data: null }, { path: 'recorrentes/' + novoId(), data: docRec(v, v.data.slice(0, 7)) }], 'Alterado: agora repete todo mês.');
    const nym = v.data.slice(0, 7), p = `meses/${nym}/itens/${e.id}`, d = { ...docMes(v), criado: num(old.criado) || Date.now() };
    return mudar(p === oldP ? [{ path: p, data: d }] : [{ path: oldP, data: null }, { path: p, data: d }], 'Alteração salva.' + (nym !== e.ym ? ` Movido para ${nomeMes(nym)}.` : ''));
  }
  const r = S.rec.get(e.id), path = 'recorrentes/' + e.id;
  if (!r) return true;
  const dia = { ...v, data: `${ym}-${v.data.slice(8, 10)}` };
  if ($('s-mes').checked) {
    const n = clone(r); n.ajustes = obj(n.ajustes); n.ajustes[ym] = { ...obj(n.ajustes[ym]), valor: v.valor };
    return mudar([{ path, data: n }], `Valor de ${nomeMes(ym)} alterado.`);
  }
  if (!v.repete) {
    const ops = [];
    if (String(r.inicio) >= ym) ops.push({ path, data: null }); else { const n = clone(r); n.fim = addM(ym, -1); ops.push({ path, data: n }); }
    const nym = v.data.slice(0, 7);
    ops.push({ path: `meses/${nym}/itens/${novoId()}`, data: docMes(v) });
    return mudar(ops, 'Alterado: agora é um lançamento só deste mês.');
  }
  if (String(r.inicio) >= ym) {
    const n = clone(r); Object.assign(n, { tipo: v.tipo, desc: v.desc, cat: v.cat, valor: v.valor, dia: +dia.data.slice(8, 10) });
    n.ajustes = { ...so(n.ajustes, k => k < ym), ...semValor(n.ajustes, ym) };
    return mudar([{ path, data: n }], 'Alteração salva.');
  }
  const velho = clone(r); velho.fim = addM(ym, -1); velho.ajustes = so(r.ajustes, k => k < ym);
  const novoDoc = { ...docRec(dia, ym), fim: r.fim || null, ajustes: semValor(r.ajustes, ym) };
  return mudar([{ path, data: velho }, { path: 'recorrentes/' + novoId(), data: novoDoc }], `Alteração salva de ${nomeMes(ym)} em diante.`);
}
async function excluir() {
  const e = S.edit, ym = S.mes;
  if (!e) return;
  let ok;
  if (e.kind === 'lote') { const L = semItemDoLote(e); if (!L) { fechar(); return; } L.n.itens.splice(L.i, 1); ok = await mudar([{ path: L.path, data: L.n.itens.length ? L.n : null }], 'Lançamento excluído.'); }
  else if (e.kind === 'mes') ok = await mudar([{ path: `meses/${e.ym}/itens/${e.id}`, data: null }], 'Lançamento excluído.');
  else {
    const r = S.rec.get(e.id), path = 'recorrentes/' + e.id;
    if (!r) { fechar(); return; }
    if ($('s-mes').checked) { const n = clone(r); n.ajustes = obj(n.ajustes); n.ajustes[ym] = { ...obj(n.ajustes[ym]), skip: true }; ok = await mudar([{ path, data: n }], `Removido só de ${nomeMes(ym)}.`); }
    else if (String(r.inicio) >= ym) ok = await mudar([{ path, data: null }], 'Lançamento excluído.');
    else { const n = clone(r); n.fim = addM(ym, -1); ok = await mudar([{ path, data: n }], `Encerrado a partir de ${nomeMes(ym)}.`); }
  }
  if (ok) fechar();
}
async function marcarPago(id) {
  const r = S.rec.get(id); if (!r) return;
  const n = clone(r); n.ajustes = obj(n.ajustes); const a = obj(n.ajustes[S.mes]); const chk = !a.pago;
  n.ajustes[S.mes] = { ...a, pago: chk };
  await mudar([{ path: 'recorrentes/' + id, data: n }], chk ? `${norm(r).desc}: pago.` : null);
}

/* ---------- aviso ---------- */
let tt = 0, desfazer = null;
function toast(msg, undo) {
  $('toast-t').textContent = msg; desfazer = undo || null;
  $('toast-u').hidden = !undo; $('toast').hidden = false;
  clearTimeout(tt); tt = setTimeout(() => { $('toast').hidden = true; desfazer = null; }, undo ? 7000 : 4500);
}
$('toast-u').addEventListener('click', () => { const f = desfazer; $('toast').hidden = true; desfazer = null; f?.(); });

/* ---------- navegação e eventos ---------- */
function irView() {
  const h = location.hash.slice(1);
  const v = VIEWS.includes(h) ? h : 'inicio';
  if (v !== S.view) { S.view = v; window.scrollTo(0, 0); if (v === 'ia') carregarUso(); }
  agendar();
}
addEventListener('hashchange', irView);
function irMes(m) {
  S.mes = m; S.abertosL.clear();
  if (S.edit) fechar();
  if (!S.aberto) $('f-data').value = dataPadrao();
  agendar();
}
const irPara = v => { if (location.hash !== '#' + v) location.hash = v; else irView(); };
$('m-ant').addEventListener('click', () => irMes(addM(S.mes, -1)));
$('m-prox').addEventListener('click', () => irMes(addM(S.mes, 1)));
$('m-hoje').addEventListener('click', () => irMes(ymHoje()));
document.querySelectorAll('input[name=tipo]').forEach(r => r.addEventListener('change', aoMudarTipo));
$('f-repete').addEventListener('change', rotData);
$('f-cat').addEventListener('change', e => { if (e.isTrusted) catTocada = true; });
document.querySelectorAll('input[name=escopo]').forEach(r => r.addEventListener('change', rotExcluir));
$('f-del').addEventListener('click', excluir);
$('f-del2').addEventListener('click', excluir);
$('fab').addEventListener('click', novo);
$('novo').addEventListener('submit', async e => {
  e.preventDefault();
  const valor = parseValor($('f-valor').value);
  if (!valor) { $('f-erro').textContent = 'Digite um valor, por exemplo 49,90.'; $('f-valor').focus(); return; }
  let data = $('f-data').value;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) data = dataPadrao();
  const tipo = tipoSel(), cat = $('f-cat').value;
  const v = { tipo, valor, cat, data, desc: ($('f-desc').value.trim() || nomeCat(cat)).slice(0, 80), repete: repete() };
  $('f-erro').textContent = ''; $('f-ok').disabled = true;
  const ok = S.edit ? await salvarEdicao(v) : await adicionar(v);
  $('f-ok').disabled = false;
  if (!ok) return;
  if (!S.edit) limparForm();
  fechar();
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const a = b.dataset.a, k = b.closest('[data-k]')?.dataset.k;
  if (a === 'fechar') fechar();
  else if (a === 'novo') novo();
  else if (a === 'edit' && k) entrarEdicao(k);
  else if (a === 'pago' && k?.startsWith('rec:')) marcarPago(k.slice(4));
  else if (a === 'imp') abrirImp();
  else if (a === 'impfechar') fecharImp();
  else if (a === 'impparar') { const I = S.imp; I.cancel = true; I.ctl?.abort(); impErro('Leitura interrompida.', !!I.partes?.length); }
  else if (a === 'impcont') { if (S.imp.partes?.length) processarPartes(); else lerPdf(); }
  else if (a === 'impsenha') { const s = $('imp-senha')?.value || ''; if (s) lerPdf(s); }
  else if (a === 'impsalvar') salvarImp();
  else if (a === 'impdescartar') { S.imp = { etapa: 'escolher' }; renderImp(); }
  else if (a === 'impver' || a === 'impia') { const m = S.imp.mesPrincipal; fecharImp(); S.imp = null; irMes(m); irPara(a === 'impia' ? 'ia' : 'lancamentos'); if (a === 'impia') setTimeout(analisar, 50); }
  else if (a === 'rman') apagarAnalise();
  else if (a === 'fidon') ativarFid(b);
  else if (a === 'fidnao') recusarFid();
  else if (a === 'rmlote') { const lid = b.dataset.l; mudar([{ path: `meses/${S.mes}/lotes/${lid}`, data: null }], 'Extrato removido deste mês.'); }
});
$('imp-c').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'imp-senha') { e.preventDefault(); const s = e.target.value; if (s) lerPdf(s); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (S.impAberto) fecharImp(); else if (S.aberto) fechar(); } });
document.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => { S.filtro = c.dataset.f; agendar(); }));
$('grupos').addEventListener('toggle', e => { const d = e.target; if (!d.dataset?.lg) return; d.open ? S.abertosL.add(d.dataset.lg) : S.abertosL.delete(d.dataset.lg); }, true);
$('busca').addEventListener('input', e => { S.busca = e.target.value; agendar(); });
let mt = 0, metaPendente = false;
function mudarMeta(d) {
  const m = Math.max(0, Math.min(90, S.cfg.meta + d));
  if (m === S.cfg.meta) return;
  S.cfg.meta = m; metaPendente = true; agendar();
  clearTimeout(mt); mt = setTimeout(() => { mudar([{ path: 'config/geral', data: { meta: m } }], null, false).finally(() => { metaPendente = false; }); }, 700);
}
$('meta-m').addEventListener('click', () => mudarMeta(-5));
$('meta-p').addEventListener('click', () => mudarMeta(5));
$('ia-btn').addEventListener('click', analisar);
$('ia-stop').addEventListener('click', () => S.ia?.ctl.abort());
/* ---------- início ---------- */
$('f-data').value = dataPadrao();
aoMudarTipo();
api('/api/eu').then(destrancar, e => {
  trancar(e.code === 'rede' ? 'Sem conexão com a internet. Confira a rede e tente de novo.' : '');
});
}
