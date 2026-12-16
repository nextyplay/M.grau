# M.GRAU — Site institucional

Site simples e responsivo para a **M.GRAU**: formaturas em geral, casamentos, festas de 15 anos, decoração, buffet e cerimonial. Becas, canudos, quadros, placas de vidro e fotos.

- Instagram: [@m.grau_e_cia](https://www.instagram.com/m.grau_e_cia/)
- WhatsApp: (91) 98434-7877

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

Abra `js/config.js` e confira `ddd` e `phone`. Os links em `index.html` também trazem o número (para funcionar sem JavaScript); se trocar o número, troque nos dois lugares.

## Testar localmente

```bash
python3 -m http.server 8000
```

Acesse http://localhost:8000.

## Publicar no GitHub Pages

1. No repositório, abra *Settings → Pages*.
2. Em *Source*, escolha **Deploy from a branch**.
3. Em *Branch*, escolha `main` e a pasta `/ (root)`, e clique em *Save*.
4. Em 1 ou 2 minutos o site fica no ar no endereço mostrado nessa tela.

## Segurança

Veja [SECURITY.md](SECURITY.md).
