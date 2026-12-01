# Política de segurança

## Como o site é protegido

- **Site estático**: sem servidor, sem banco de dados e sem login. Não há dados de clientes armazenados.
- **Content-Security-Policy (CSP)** na página: só carrega scripts e estilos do próprio site, bloqueia frames, bloqueia `connect-src` e `form-action`.
- **Sem dependências externas**: nenhuma fonte, biblioteca ou script de terceiros (sem CDN).
- **Links externos** usam `rel="noopener noreferrer"`.
- **Formulário**: não envia dados a servidor. Os campos são limpos (caracteres de controle removidos, tamanho limitado) e usados só para montar a mensagem de WhatsApp, codificada com `encodeURIComponent`.
- **Sem JavaScript inline** e sem `innerHTML`, o que reduz o risco de XSS.
- **Sem automações**: o repositório não usa GitHub Actions, então não há tokens nem pipelines que possam ser abusados.

## Recomendações para o dono do repositório

1. Ative a **autenticação em dois fatores (2FA)** na conta do GitHub.
2. Em *Settings → Code security*, ative **Dependabot alerts**, **Dependabot security updates** e **Secret scanning**.
3. Em *Settings → Branches*, proteja a branch `main` (exigir pull request e bloquear force push).
4. Nunca coloque senhas, tokens ou chaves neste repositório. Tudo aqui é público.
5. No GitHub Pages, ative **Enforce HTTPS**.

## Limitação conhecida

O GitHub Pages não permite definir cabeçalhos HTTP próprios. Por isso a CSP vai em uma tag `<meta>`, e a diretiva `frame-ancestors` não tem efeito nesse formato. Se o site for movido para um host que aceite cabeçalhos (Netlify, Vercel, Cloudflare Pages), use o arquivo `headers.example` como base.

## Reportar uma vulnerabilidade

Use *Security → Report a vulnerability* neste repositório (relato privado) ou entre em contato pelo WhatsApp da M.GRAU. Não abra issues públicas com detalhes de falhas.
