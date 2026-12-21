# Controle de Gastos

Site de controle de gastos mês a mês, feito para o celular. Registra faturamento, gastos fixos, recorrentes e
variáveis, importa o extrato do banco em PDF (a IA organiza as movimentações por categoria) e faz uma análise do mês
com dicas de economia.

Roda de graça no Cloudflare (Workers + Durable Objects). A IA usa a chave da API da Anthropic do dono do site.

## Como está montado

| Pasta / arquivo | O que é |
|---|---|
| `public/` | A página (HTML, CSS e `app.js`), o leitor de PDF (`vendor/`), ícones e o `_headers` com as proteções do navegador |
| `src/worker.js` | As rotas `/api/`: login, leitura e gravação dos lançamentos, IA |
| `src/dados.js` | O banco (SQLite dentro de um Durable Object): lançamentos, sessões, chaves do Face ID, tentativas de login e uso da IA |
| `src/faceid.js` | Conferência das chaves de acesso (passkeys) usadas no login com Face ID |
| `src/ia.js` | Os prompts e as chamadas à API da Anthropic |
| `wrangler.jsonc` | Configuração do Cloudflare |

- **Login de verdade:** a senha é conferida no servidor. Depois de 5 tentativas erradas em 15 minutos (ou 30 em
  1 hora para o mesmo usuário), o login fica bloqueado por um tempo. A sessão fica num cookie que o JavaScript não lê;
  com "Lembrar neste aparelho" dura 90 dias (e se renova com o uso), sem ela, 12 horas.
- **Face ID:** depois de entrar com a senha, o Início oferece "Entrar com Face ID". Usa chaves de acesso (passkeys):
  o iPhone guarda a chave privada nas Senhas do iCloud e só a usa depois do Face ID; o servidor guarda a chave pública
  e confere a assinatura de cada entrada. Num aparelho com Face ID ativado, a sessão acaba depois de 15 minutos sem
  usar o app (`FACEID_INATIVO` em `src/dados.js`) e a tela pede o Face ID de novo. A senha continua funcionando.
- **Usuários:** `caio_henrique` e `admin` (maiúsculas ou minúsculas tanto faz). Os dois veem os mesmos dados; só o
  `admin` vê quanto a IA custou no mês.
- **IA:** modelo `claude-opus-5-5`. Se o modelo recusar um pedido por engano, a própria API tenta de novo num modelo
  reserva (fallback do servidor, ligado). Há um teto de gasto por mês (`LIMITE_DOLARES_MES` no `wrangler.jsonc`,
  hoje US$ 25): ao chegar nele, a IA para até o mês virar.

## Segredos (cadastrados no painel do Cloudflare, nunca no código)

Em **Workers & Pages → controle-gastos → Settings → Variables and Secrets**, tipo **Secret**:

| Nome | Valor |
|---|---|
| `ANTHROPIC_API_KEY` | a chave da API da Anthropic |
| `SENHA_CAIO` | a senha do usuário `caio_henrique` |
| `SENHA_ADMIN` | a senha do usuário `admin` |

## Publicar

O Cloudflare publica sozinho a cada push na branch `main` (Workers Builds ligado a este repositório).

## Rodar no computador

```bash
npm install
```

Crie um arquivo `.dev.vars` (ele não vai para o Git) com `ANTHROPIC_API_KEY`, `SENHA_CAIO` e `SENHA_ADMIN`, e rode:

```bash
npm run dev
```
