# Documentação do Projeto: Novo Site LK Aços

**Cliente:** LK Distribuição de Aços (LK Aços), Jacareí/SP
**Desenvolvedor:** Gabriel de Andrade
**Agência:** uaPs!
**Versão:** 1.1 · **Data:** 03/12/2026

> Observação: o pedido do projeto citava "Cliente Alberto Lino". Esse nome parece vir do projeto Lino Aços Steel. Este documento usa a LK Aços como cliente; ajuste o nome do responsável quando confirmado.

---

## 1. Resumo

O novo site substitui os dois sites Wix da LK Aços (o antigo `lkacosdistribuicao.wixsite.com/lkacos` e o atual `lkacosdistribuicao.wixsite.com/my-site-3`) por um site único, próprio, leve e responsivo, pronto para o domínio `www.lkacos.com.br`, que hoje está fora do ar.

A identidade visual do site original foi mantida e modernizada. O foco passou a ser gerar **pedidos de orçamento pelo WhatsApp**, com informações claras sobre cada linha de produto e total conformidade com a **LGPD**.

## 2. Situação anterior

| Item | Como era |
|---|---|
| Endereço | Dois sites em subdomínio gratuito `wixsite.com`; um deles marcado como "OLD". O domínio `lkacos.com.br` (link da bio do Instagram) mostrava uma página de erro do Wix. |
| Plataforma | Wix, com faixa de anúncio do Wix no site atual. |
| Estrutura | Várias páginas de produto contendo apenas galerias de fotos, sem descrição. |
| Contato | Formulário simples; sem botão de WhatsApp no site atual. |
| Conteúdo | Textos duplicados entre os dois sites e erros de digitação ("seguimentos"). |
| LGPD | Sem Política de Privacidade, Termos de Uso, Política de Cookies ou aviso de cookies. |
| SEO | Sem descrições, dados estruturados ou sitemap próprios. |
| Celular | Layout adaptado pelo Wix, com galerias pesadas e carregamento lento. |

## 3. O que mudou

### 3.1 Estrutura e navegação
- **Antes:** várias páginas separadas, uma por produto, e dois sites concorrentes.
- **Agora:** um site **one page** com páginas legais separadas.
- **Barra superior fina** com telefone, e-mail, horário e redes sociais; ela some ao rolar a página.
- **Menu fixo** com links leves (Home, Quem Somos, Produtos, Serviços, Contato), sublinhado ciano animado e botão arredondado "Solicite um orçamento" que abre o WhatsApp.
- O menu marca automaticamente a seção em que o visitante está e vira **menu hambúrguer** no celular.

### 3.2 Identidade visual
Mantida a essência do site original:
- **Cores:** azul-marinho `#0A1D30`, azul profundo `#00072B`, verde-petróleo `#007779`/`#074151` e ciano `#00C3C3` para destaques e botões.
- **Tipografia:** Open Sans (títulos e textos) e Barlow (menu), com títulos em caixa alta e a palavra-chave em destaque ciano, como no site original.
- **Elementos gráficos:** os quadrados arredondados inclinados do banner original foram redesenhados em CSS, sem imagens extras.
- **Logo:** nova versão do monograma LK no cabeçalho e no rodapé; favicon próprio em SVG.

### 3.3 Produtos
- **Antes:** galerias sem texto explicativo.
- **Agora:** 7 cartões de produto (aços planos, vigas, perfis e barras, tubos, telhas, grade piso, estruturas metálicas) com foto, descrição, lista de itens e dois botões: **Ver fotos** (galeria) e **Orçar** (WhatsApp já com o nome do produto).
- Um 8º cartão leva ao **catálogo em PDF**.

### 3.4 Galeria de fotos
- Janela em tela cheia com foto grande, miniaturas, setas, teclado (← → Esc) e gesto de arrastar no celular.
- Botão "Pedir orçamento desta linha" dentro da galeria.
- As fotos foram baixadas dos sites antigos e organizadas por categoria.

### 3.5 Novas seções
- **Quem somos em duas colunas:** foto do profissional em ação com uma segunda foto sobreposta e selo "Aço carbono" de um lado; do outro, o texto institucional, 4 diferenciais e botão "Fale com um especialista". No celular, a foto fica acima do texto.
- **Missão, Visão e Valores** com ícones.
- **Faixa de destaques** (linhas de produtos, itens, pronta entrega, região atendida), sem números inventados.
- **Por que escolher a LK Aços:** pronta entrega, corte sob medida, qualidade, atendimento técnico, entrega na região, orçamento rápido.
- **Setores atendidos:** construção civil, indústria, metalúrgicas, serralherias, galpões e coberturas, manutenção industrial.
- **Como funciona:** 4 passos, da solicitação à entrega.
- **Catálogo:** mockup do catálogo e botão de download.
- **Mapa** do Google com o endereço da empresa.

### 3.6 Contato e orçamento
- Formulário com nome, empresa, telefone (com máscara), e-mail, cidade, produto e detalhes.
- Validação de campos obrigatórios e **caixa de consentimento LGPD obrigatória**.
- Ao enviar, o pedido abre no **WhatsApp comercial** com todas as informações organizadas.
- **Botão flutuante de WhatsApp** em todas as páginas.

### 3.7 LGPD (Lei nº 13.709/2018)
- **Política de Privacidade:** controlador, dados coletados, finalidades e bases legais (art. 7º), compartilhamento, prazos de guarda, direitos do titular (art. 18), segurança, encarregado (DPO) e canal da ANPD.
- **Termos de Uso** e **Política de Cookies** com tabela dos cookies.
- **Aviso de cookies** com Aceitar, Recusar e Configurar; escolha salva e reabrível pelo link "Preferências de cookies" no rodapé.
- Ferramentas de estatística e marketing (Google Analytics, Meta Pixel) só carregam com consentimento.

### 3.8 Rodapé
- Logo, texto institucional e redes sociais (Instagram, Facebook, LinkedIn).
- Colunas de Produtos, Institucional e Atendimento (endereço, telefones, e-mail, horário).
- Barra legal com CNPJ, Privacidade, Termos, Cookies, Direitos LGPD e Preferências de cookies.
- Crédito: "Site desenvolvido pela agência uaPs! · Gabriel de Andrade".

### 3.9 SEO e desempenho
- Título e descrição otimizados para "distribuidora de aço carbono em Jacareí e Vale do Paraíba".
- Open Graph para compartilhamento no WhatsApp e redes sociais.
- Dados estruturados **schema.org LocalBusiness** (endereço, telefone, horário, redes).
- `sitemap.xml`, `robots.txt`, página 404 e `.htaccess` com HTTPS e cache.
- Código puro (HTML, CSS, JS), sem plataforma: carrega mais rápido e não tem anúncios.
- Imagens com carregamento tardio.

### 3.10 Responsividade e acessibilidade
- Mobile first, testado em 320, 390 e 1366 px sem rolagem lateral.
- Pontos de quebra em 1100, 920 e 640 px.
- Link "pular para o conteúdo", foco visível, textos alternativos, rótulos nos campos e respeito à opção "reduzir movimento".

## 4. Comparativo rápido

| Característica | Sites Wix | Novo site |
|---|---|---|
| Domínio próprio | Não (fora do ar) | Sim, pronto para lkacos.com.br |
| Quantidade de sites | 2 | 1 |
| Anúncio da plataforma | Sim | Não |
| WhatsApp | Não | Botão flutuante, cards, galeria e formulário |
| Descrição dos produtos | Não | Sim, com itens de cada linha |
| Catálogo PDF | Só no site antigo | Em 2 pontos da página |
| LGPD | Não | Políticas completas e aviso de cookies |
| SEO técnico | Básico | Metatags, schema, sitemap |
| Celular | Adaptado | Projetado primeiro para o celular |
| Custo mensal de plataforma | Plano Wix | Apenas hospedagem |

## 5. Mídias

Todo o conteúdo encontrado nos dois sites foi baixado e organizado por tipo:

| Pasta | Conteúdo |
|---|---|
| `fotos/<categoria>/` | 99 imagens: acos-planos, vigas, perfis-e-barras, tubos-metalicos, telhas, grade-piso, estruturas-metalicas, institucional e site-atual |
| `imagens/marca/` | Logo novo e logo do site antigo |
| `pdf/` | `catalogo-lk-acos.pdf` |
| `videos/` | Nenhum vídeo nos sites; os vídeos do Instagram devem ser salvos manualmente |
| `docs/manifesto-midias.csv` | Lista de cada arquivo com origem |

## 6. Tecnologias

HTML5, CSS3 (variáveis, Grid, Flexbox), JavaScript puro, Google Fonts (Open Sans e Barlow), Google Maps (incorporado), WhatsApp (wa.me).

## 7. Pendências para publicação

1. Confirmar o número do WhatsApp comercial (hoje (12) 99182-1983).
2. Informar o CNPJ (hoje "00.000.000/0000-00").
3. Informar o encarregado de dados (DPO) e confirmar o e-mail diretoria@lkacos.com.br.
4. Apontar o domínio lkacos.com.br para a nova hospedagem.
5. Revisão jurídica dos textos legais.
6. Opcional: ativar Google Analytics e Meta Pixel (já previsto no consentimento) e criar o Perfil da Empresa no Google.

## 8. Próximos passos sugeridos

- Páginas individuais por produto com tabela de bitolas (melhora o SEO).
- Seção de obras e clientes atendidos (prova social).
- Envio do formulário também por e-mail.
- Integração do feed do Instagram.

---

*Documento elaborado pela agência uaPs! · Desenvolvedor: Gabriel de Andrade · 03/12/2026*
