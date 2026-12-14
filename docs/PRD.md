# PRD: Novo site institucional LK Aços

**Produto:** site institucional da LK Distribuição de Aços · **Versão:** 1.0 · **Data:** 03/12/2026
**Desenvolvedor:** Gabriel de Andrade · **Agência:** uaPs!

## 1. Contexto

A LK Aços distribui aço carbono em Jacareí/SP e atende o Vale do Paraíba. A empresa tem dois sites no Wix (um antigo, `lkacos`, e outro mais recente, `my-site-3`), além de Instagram, Facebook e LinkedIn. Os dois sites dividem a atenção do cliente, ficam em endereços `wixsite.com` sem domínio próprio, têm conteúdo repetido e galerias pesadas, e não têm política de privacidade nem aviso de cookies exigidos pela LGPD.

## 2. Objetivo

Unificar a presença on-line em **um único site rápido, responsivo e próprio**, mantendo a identidade visual do site original (azul-marinho, verde-petróleo e ciano, tipografia Open Sans/Barlow, formas geométricas inclinadas) e transformando visitas em **pedidos de orçamento pelo WhatsApp**.

## 3. Público

- Compradores de construtoras e indústrias.
- Serralheiros, metalúrgicas e montadores de estruturas.
- Pessoas físicas com obras (coberturas, mezaninos, portões).

## 4. Métricas de sucesso

| Métrica | Meta inicial |
|---|---|
| Cliques em WhatsApp e envios do formulário | Medir na 1ª semana e crescer mês a mês |
| Downloads do catálogo | Medir |
| Tempo de carregamento no celular (4G) | Menos de 3 s |
| Nota Lighthouse (desempenho, SEO, acessibilidade) | 90 ou mais |

## 5. Escopo (v1.0)

### Incluído
1. **Home one page** com seções: Hero, Quem somos, Missão/Visão/Valores, faixa de destaques, Produtos (7 linhas + catálogo), Por que a LK Aços, Setores atendidos, Como funciona, Catálogo, Contato e Mapa.
2. **Galerias** por linha de produto (aços planos, vigas, perfis e barras, tubos, telhas, grade piso, estruturas metálicas).
3. **Formulário de orçamento** que valida os dados, pede consentimento LGPD e abre o WhatsApp com a mensagem pronta.
4. **LGPD:** Política de Privacidade, Termos de Uso, Política de Cookies e aviso de cookies com aceitar/recusar/configurar.
5. **Rodapé completo:** contatos, horário, redes sociais, links legais, CNPJ e crédito da agência.
6. **SEO técnico:** metatags, Open Graph, schema.org LocalBusiness, sitemap, robots, página 404.
7. **Pacote de mídias** organizado por tipo (fotos, imagens, PDF, vídeos) com manifesto.

### Fora do escopo (próximas versões)
- Loja virtual e pagamentos.
- Painel administrativo (CMS) para editar textos.
- Envio do formulário por e-mail (servidor) e CRM.
- Blog e páginas individuais por produto.
- Versão em outros idiomas.

## 6. Requisitos funcionais

| ID | Requisito |
|---|---|
| RF01 | Menu fixo com links para as seções e botão "Orçamentos"; vira menu hambúrguer abaixo de 920 px. |
| RF02 | Todos os botões de WhatsApp abrem `wa.me/5512991821983` com mensagem pré-preenchida conforme o contexto. |
| RF03 | "Ver fotos" abre a galeria da linha, com setas, miniaturas, teclado (← → Esc) e arrastar no celular. |
| RF04 | O formulário exige nome, telefone com DDD e aceite da Política de Privacidade; e-mail é validado se preenchido. |
| RF05 | Ao enviar, o pedido abre no WhatsApp e aparece a confirmação na tela. |
| RF06 | Aviso de cookies na primeira visita; a escolha fica salva e pode ser alterada pelo rodapé. |
| RF07 | Ferramentas de estatística/marketing só carregam com consentimento. |
| RF08 | Catálogo em PDF disponível para download em 2 pontos da página. |

## 7. Requisitos não funcionais

- HTML, CSS e JavaScript puros, sem dependências; funciona em qualquer hospedagem.
- Mobile first; sem rolagem horizontal de 320 px a 1920 px.
- Imagens com carregamento tardio (`loading="lazy"`).
- Acessibilidade WCAG 2.1 nível AA como referência.
- Compatível com Chrome, Safari, Edge e Firefox atuais, Android e iOS.

## 8. Identidade visual

| Elemento | Valor |
|---|---|
| Azul-marinho (fundo principal) | `#0A1D30` |
| Azul profundo | `#00072B` |
| Verde-petróleo | `#007779` / `#074151` |
| Ciano (destaques e CTA) | `#00C3C3` |
| Cinzas | `#FAFAFA` `#EFF1F2` `#D9D9D9` `#7B7B7B` `#525252` |
| Títulos e texto | Open Sans |
| Menu | Barlow |
| Elemento gráfico | Quadrados arredondados inclinados 45° (vindos do site original) |

## 9. Pendências do cliente

- Confirmar número do WhatsApp comercial, CNPJ e o encarregado de dados (DPO).
- Confirmar domínio (`lkacos.com.br`) e hospedagem.
- Enviar vídeos do Instagram que devam entrar no site.
- Revisão jurídica dos textos legais.

## 10. Entregáveis

- Código do site (HTML, CSS, JS).
- Pastas de mídias (fotos, imagens, PDF, vídeos) e manifesto CSV.
- README, este PRD, Documentação de Mudanças (MD e DOCX) e levantamento de presença digital.
