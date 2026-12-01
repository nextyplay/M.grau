# M.GRAU — Site institucional

Site simples e responsivo para a **M.GRAU**: formaturas em geral, casamentos, festas de 15 anos, decoração, buffet e cerimonial. Becas, canudos, quadros, placas de vidro e fotos.

- Instagram: [@m.grau_e_cia](https://www.instagram.com/m.grau_e_cia/)
- WhatsApp: 98434-7877

## Estrutura

```
index.html        página única
css/style.css     estilos
js/config.js      número de WhatsApp e textos (edite aqui)
js/main.js        menu, links e formulário
favicon.svg
SECURITY.md       política e boas práticas de segurança
```

## Configurar o WhatsApp

Abra `js/config.js` e preencha o `ddd` (2 dígitos). Sem o DDD, os botões levam para a seção de contato.

## Testar localmente

```bash
python3 -m http.server 8000
```

Acesse http://localhost:8000.

## Publicar no GitHub Pages

1. Envie o código para a branch `main`.
2. Em *Settings → Pages*, escolha **Source: GitHub Actions**.
3. O workflow `.github/workflows/pages.yml` publica o site a cada push.

## Segurança

Veja [SECURITY.md](SECURITY.md).
