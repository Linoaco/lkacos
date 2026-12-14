# Site LK Aços (LK Distribuição de Aços)

Site institucional novo da LK Aços: estático, 100% responsivo e pronto para qualquer hospedagem (HostGator, Hostinger, Locaweb, Vercel, Netlify etc.).

- **Cliente:** LK Distribuição de Aços, Jacareí/SP
- **Desenvolvedor:** Gabriel de Andrade
- **Agência:** uaPs!
- **Versão:** 1.0 · 03/12/2026

## Estrutura de pastas

```
lk-acos-site/
├── index.html                    Página principal (one page)
├── politica-de-privacidade.html  LGPD
├── termos-de-uso.html
├── politica-de-cookies.html
├── 404.html
├── robots.txt · sitemap.xml · .htaccess
├── css/style.css                 Todo o visual (cores, fontes, responsivo)
├── js/main.js                    Menu, WhatsApp, galeria, formulário, cookies
├── js/galerias.js                Lista de fotos de cada galeria de produto
├── js/midias-online.js           Reserva: carrega as mídias do Wix se faltarem na pasta
├── fotos/<categoria>/            Fotos dos produtos e institucionais
├── imagens/marca/                Logotipos
├── imagens/favicon.svg
├── pdf/catalogo-lk-acos.pdf      Catálogo para download
├── videos/                       Vídeos (ver LEIA-ME)
└── docs/                         README, PRD, documentação de mudanças, manifesto de mídias
```

## Antes de publicar

1. **Mídias:** extraia o arquivo `lk-acos-midias.zip` na raiz do site (mesma pasta do `index.html`); os caminhos já batem com o zip. Enquanto isso não for feito, o arquivo `js/midias-online.js` carrega cada foto, logo e o catálogo do endereço original no Wix, então o site nunca mostra imagem quebrada. Depois de extrair as mídias, esse arquivo pode ficar (não atrapalha) ou ser removido.
2. **Confirmar com o cliente:**
   - WhatsApp comercial: `5512991821983` (em `js/main.js`, variável `WHATSAPP`, e nos links `wa.me` do HTML).
   - CNPJ: hoje aparece `00.000.000/0000-00` no rodapé e nas páginas legais.
   - Encarregado de dados (DPO): nome e e-mail em `politica-de-privacidade.html`.
   - Domínio: os links canônicos, `sitemap.xml` e `robots.txt` usam `https://www.lkacos.com.br/`.
3. **Revisão jurídica** dos textos de privacidade, termos e cookies.

## Como editar

| O que mudar | Onde |
|---|---|
| Cores e fontes | `css/style.css`, bloco `:root` no topo |
| Número do WhatsApp | `js/main.js` (`WHATSAPP`) e busca por `wa.me/` nos HTML |
| Fotos de uma galeria | `js/galerias.js` |
| Textos e produtos | `index.html` |
| Google Analytics / Meta Pixel | `js/main.js`, função `applyConsent` (só carregar se houver consentimento) |

## Recursos

- Layout mobile first, testado em 320, 390 e 1366 px sem rolagem lateral.
- Menu hambúrguer no celular, botão flutuante do WhatsApp e botão "voltar ao topo".
- Galeria de fotos por linha de produto, com teclado e gesto de arrastar no celular.
- Formulário de orçamento com validação, máscara de telefone e consentimento LGPD; ao enviar, abre o WhatsApp com o pedido montado.
- Aviso de cookies com aceitar, recusar e configurar; escolha guardada no navegador e reabrível pelo rodapé.
- SEO: títulos, descrições, Open Graph, dados estruturados (LocalBusiness), sitemap e robots.
- Acessibilidade: link "pular para o conteúdo", textos alternativos, foco visível, respeito a "reduzir movimento".
