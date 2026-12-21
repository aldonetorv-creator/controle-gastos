// Entrar com Face ID, pelo padrão de "chaves de acesso" (passkeys / WebAuthn).
// O iPhone cria um par de chaves para este site. A chave privada nunca sai do aparelho (fica nas Senhas do iCloud)
// e só assina depois do Face ID. O servidor guarda a chave pública e confere a assinatura a cada entrada.
const enc = new TextEncoder(), dec = new TextDecoder();

export function b64url(bytes) {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function deB64url(s, max) {
  if (typeof s !== 'string' || !s || s.length > max || !/^[A-Za-z0-9_-]+$/.test(s)) return null;
  try {
    const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - s.length % 4) % 4));
    return Uint8Array.from(b, c => c.charCodeAt(0));
  } catch { return null; }
}
export const resumo = async d => new Uint8Array(await crypto.subtle.digest('SHA-256', typeof d === 'string' ? enc.encode(d) : d));
export const iguais = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

// Tipos de chave aceitos: -7 (ES256, o do iPhone) e -257 (RS256, o do Windows Hello).
const ALG = {
  '-7': { importar: { name: 'ECDSA', namedCurve: 'P-256' }, conferir: { name: 'ECDSA', hash: 'SHA-256' }, der: true },
  '-257': { importar: { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, conferir: { name: 'RSASSA-PKCS1-v1_5' } }
};
export const ALGS = Object.keys(ALG).map(Number);
export const algAceito = a => Object.hasOwn(ALG, String(a));
export const importarChave = (spki, alg) => crypto.subtle.importKey('spki', spki, ALG[alg].importar, false, ['verify']);

// clientDataJSON: confere o tipo de operação e o endereço do site; devolve o desafio que foi assinado.
export function lerCliente(bytes, tipo, origem) {
  let c;
  try { c = JSON.parse(dec.decode(bytes)); } catch { return null; }
  if (!c || c.type !== tipo || c.origin !== origem || c.crossOrigin === true || typeof c.challenge !== 'string') return null;
  return c.challenge;
}

// authenticatorData: precisa ser deste site, com a pessoa presente (UP) e o Face ID confirmado (UV).
export async function lerAutenticador(auth, rpId) {
  if (!auth || auth.length < 37) return null;
  if (!iguais(auth.subarray(0, 32), await resumo(rpId))) return null;
  const f = auth[32];
  if (!(f & 0x01) || !(f & 0x04)) return null;
  const contador = ((auth[33] << 24) | (auth[34] << 16) | (auth[35] << 8) | auth[36]) >>> 0;
  let credId = null;
  if (f & 0x40) {
    if (auth.length < 55) return null;
    const n = (auth[53] << 8) | auth[54];
    if (n < 16 || n > 1023 || auth.length < 55 + n) return null;
    credId = auth.subarray(55, 55 + n);
  }
  return { contador, credId };
}

// A assinatura ES256 vem no formato DER; o WebCrypto quer r e s colados, 32 bytes cada.
function derParaBruto(der) {
  let i = 0;
  const byte = () => { if (i >= der.length) throw new Error('der'); return der[i++]; };
  if (byte() !== 0x30) throw new Error('der');
  const l = byte();
  if (l & 0x80) i += l & 0x7f;
  const inteiro = () => {
    if (byte() !== 0x02) throw new Error('der');
    const n = byte();
    if (n < 1 || n > 33 || i + n > der.length) throw new Error('der');
    let v = der.subarray(i, i + n); i += n;
    while (v.length > 32 && v[0] === 0) v = v.subarray(1);
    if (v.length > 32) throw new Error('der');
    const o = new Uint8Array(32); o.set(v, 32 - v.length);
    return o;
  };
  const r = inteiro(), s = inteiro(), out = new Uint8Array(64);
  out.set(r); out.set(s, 32);
  return out;
}

export async function conferirAssinatura(spki, alg, auth, cliente, assinatura) {
  const a = ALG[alg];
  if (!a || !spki) return false;
  try {
    const chave = await importarChave(spki, alg);
    const dados = new Uint8Array(auth.length + 32);
    dados.set(auth); dados.set(await resumo(cliente), auth.length);
    return await crypto.subtle.verify(a.conferir, chave, a.der ? derParaBruto(assinatura) : assinatura, dados);
  } catch { return false; }
}
