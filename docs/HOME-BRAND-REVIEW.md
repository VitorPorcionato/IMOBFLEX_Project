GATE: FAIL 64 (round 1 of 3)

# Logo oficial e encerramento da home — 25/11/2026

Revisão posterior: o degradê passou a ocupar toda a faixa, o layout foi corrigido
para zoom reduzido e as caixas clicáveis receberam movimento consistente.
Consulte [a revisão de responsividade e movimento](RESPONSIVENESS-AND-MOTION.md)
para as evidências atuais. Os apontamentos do gate abaixo são históricos.

Alteração localizada na home, cabeçalho e rodapé, mantendo Next.js, React, JavaScript, Tailwind e a organização existente. A logo fornecida pelo usuário substitui o monograma provisório. O arquivo PNG original foi preservado e seu hash foi conferido; Next Image gera as versões menores para navegação, sem carregar o arquivo original de 1,37 MB em todas as telas.

## Direção visual

Tipo service, imobiliária em São Paulo; ação principal Explorar imóveis. Paleta existente carmesim #9B1536, vinho #6E1028, dourado #B58A32, branco #FFFFFF e cinza #F3F4F6; tema escuro em grafite. Manrope nos títulos e DM Sans nos textos. Voz: atendimento direto, orientação concreta e frases curtas. Nenhum dado comercial foi inventado.

A pedido do usuário, o painel direito da abertura usa degradê carmesim para branco em CSS. A logo aparece em PNG com canal alfa real, diretamente sobre o degradê e sem caixa, borda ou sombra de painel. O texto à esquerda conserva o fundo neutro e o tema selecionado; a área da logo mantém o degradê claro também no modo escuro, para preservar a leitura da marca. O cabeçalho tem margens menores; somente a sobra branca lateral do arquivo é compensada pelo enquadramento, sem cortar a marca. O encerramento organiza três etapas em cartões, dois caminhos de navegação e três grupos de links no rodapé carmesim. O aviso do piloto ocupa um bloco próprio após um divisor.

O pedido explícito de logo, degradê, cartões, tema escuro e preservação da stack prevalece sobre as preferências da skill por fotografia, fundos planos e exportação estática. Há entrada única da marca e hover discreto nos cartões interativos; movimento reduzido desativa as animações. Não foram acrescentados shaders, carrosséis, contadores ou animações ligadas à rolagem.

## Validação

- Build de produção aprovado.
- ESLint: zero erros; três avisos anteriores na biblioteca visual, sem alterações nesses arquivos.
- Quatro testes E2E existentes aprovados no Chromium, com um worker: menu e marca entre 320/390/640/641/768/1024/1025/1440 px; páginas públicas e carregamento de imagens em 320 px; persistência do tema por teclado; acessibilidade e ausência de rolagem horizontal nas páginas home, catálogo, login e privacidade, nos temas claro/escuro em 320 e 1440 px.
- Axe não detectou violações nos critérios WCAG A/AA selecionados nesses testes. Isso não equivale a auditoria integral de acessibilidade.
- Capturas em 1440, 768 e 390 px inspecionadas, incluindo a abertura, cartões finais e rodapé. No tablet, duas colunas; no celular, uma coluna; no desktop, três etapas e quatro colunas no rodapé.
- Verificação do diff sem erros de espaços.
- O teste existente de marca foi atualizado para verificar o nome acessível do link, pois a logo passou a ser imagem em vez de texto.
- Backend desligado durante a revisão: o catálogo mostrou o estado de indisponibilidade previsto. Os testes não validam a operação de imóveis e visitas nesta execução. Não foram alterados backend ou banco.
- Não houve medição de desempenho, nem nova rodada de Firefox/WebKit nesta alteração.

## Material da empresa

A logo oficial está em frontend-imobflex/public/brand/imobflex-logo.png; componente BrandLogo.jsx; estilos home-brand.css. Fotografias ilustrativas restantes e fontes estão documentadas em ASSETS.md. Nenhuma imagem externa foi adicionada. Os serviços de formulário e o domínio canônico continuam com a configuração existente; produção depende de NEXT_PUBLIC_SITE_URL e da API. Nenhum contato .example ou fato assumido foi acrescentado.

## Resultado do verificador amplo

O resultado abaixo registra também regras editoriais próprias do checker: alturas exatas de seções, grid, hierarquia visual, copy e animações obrigatórias. Os apontamentos não foram ocultados nem tratados como aprovação. Não foi ampliada esta alteração para redesenhar as demais seções ou modificar controles de consentimento e atendimento já existentes.

O gate abaixo foi executado após a organização do rodapé e antes da troca final da logo para PNG transparente. Continua com apontamentos abertos; não é uma aprovação da página completa nem uma nova medição após o último ajuste de imagem. O build, lint e a revisão visual da transparência foram repetidos depois desse ajuste.

Após a transparência e o degradê definitivos, o teste E2E de acessibilidade e ausência de rolagem horizontal foi repetido e aprovado: home, catálogo, login e privacidade em 320 e 1440 px, temas claro e escuro. Build aprovado; lint permaneceu com zero erros e os três avisos anteriores.

## Dispensas aplicáveis

- **phone-number** — Número de WhatsApp fornecido explicitamente pelo usuário no briefing anterior; o canal deve ser preservado.
- **menu-toggle** — Este controle troca o tema e informa aria-pressed; não abre um menu. O menu real mantém aria-expanded.

## Apontamentos abertos

- **hero-fill** — main#conteudo > section.hero.home-hero "Seu próximo lugar. Sua nova história.": the next section shows on the first screen: it starts at 308px on a 900px screen (the hero ends at 308px)
- **nav** — header.topbar: the nav has no bar, and its pieces sit past the content's edges (17-1311px against 40-1400px)
- **spill** — main#conteudo > div.container.search-strip > form.search-box "O que você procura? Quero comprar Quero ": runs 107px past the bottom edge of the panel it sits on (main#conteudo > section.hero.home-hero)
- **no-visual** — main#conteudo > section.container.section:nth-of-type(3) "Encontre seu jeito de morar": no picture, effect or mock in this section; a feature section needs a visual
- **no-visual** — main#conteudo > section.journey-section "Da busca à visita, com você.": no picture, effect or mock in this section; a feature section needs a visual
- **cta** — main#conteudo > section.container.section:nth-of-type(6) "Como podemos ajudar agora?": the last section before the footer ends with no button
- **copy-headline** — main#conteudo > section.hero.home-hero > div.hero-copy > h1 "Seu próximo lugar. Sua nova história.": "Seu próximo lugar. Sua nova história." does not name what is sold (imoveis em sao paulo, imoveis, sao, paulo, from flags); only the line under it does
- **copy-fact** — main#conteudo > section.hero.home-hero > div.hero-copy > h1 "Seu próximo lugar. Sua nova história.": the first screen holds no number, price, date, place, platform or genre
- **copy-headings** — h2#cookie-title "Sua privacidade, suas escolhas": "Sua privacidade, suas escolhas" names no product, part, place or section (7 headings like it; at most one brand line per page) (and 6 more like it: "Encontre seu jeito de mo", "O catálogo está temporar", "Um novo endereço, muitas", "Santo André", ...)
- **heading-scale** — div.regions-grid > a.region-card:nth-of-type(1) > div > h3 "São Paulo": an h3 at 32px, as large as the smallest h2 (24px) or larger (and 2 more like it: "Santo André", "Campinas")
- **heading-scale** — section.container.section:nth-of-type(3) > div.section-heading > div > h2 "Encontre seu jeito de morar": h2 headings in 2 sizes, 24px ("Sua privacidade, suas es") to 43.2px (x1.80)
- **text-contrast** — div.container.section > ol.steps.journey-cards > li:nth-of-type(3) > p.muted "Tire suas dúvidas sobre o imóvel e receb": body text in #62666c on #ffffff reads 5.77:1 (needs 7:1); 2 like it, like "Explore as opções no s"
- **section-gaps** — main#conteudo > section.regions-section / main#conteudo > section.journey-section: 142px between these sections, +99% against the median 72px
- **motion-layer** — html[data-motion]: the page marks <html data-motion> but motion.css is not loaded: buttons, links, cards and photos answer nothing on hover
- **section-tile** — section.cookie-banner "Sua privacidade, suas escolhas": the header and the first section fill 308px (0.34 screens at 1440x900; the section is 211px), shorter than the screen: the first screen shows 211px of it and 592px of the next section, its heading "Seu próximo lugar. Sua nova hi" on screen
- **section-tile** — main#conteudo > section.regions-section "Um novo endereço, muitas possibilidades": the section is 694px tall (0.77 screens at 1440x900), shorter than the screen: its tile (the screen from its top) shows 693px of it and 207px of the next section, its heading "Da busca à visita, com você." on screen
- **focus-ring** — .property-card > a:focus-visible: ".property-card > a:focus-visible" in src_app_1fvb1efz_nhps._.css removes the focus outline and sets nothing in its place
- **hero-enter** — main#conteudo > section.hero.home-hero: the hero does not enter on load: no data-enter on the hero and no head line setting html.m-enter (motion.md, The hero's entrance)
- **moment-none** — (the page): a service page (--type) deals no moment: every kind carries one, two on a long page (moments.md)
- **hero-screen** — main#conteudo > section.hero.home-hero "Seu próximo lugar.Sua nova história.Da v": the hero ends at 962px on a 900px screen, 62px below the fold: it ends at the fold, 1px either way (SR-1)
- **section-height** — main#conteudo > section.container.property-paths "CasasMais espaço para viverApartamentosS": the section is 91px tall (0.1 screens), 809px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)
- **section-air** — main#conteudo > div.container.search-strip / main#conteudo > section.container.property-paths: 61px of air between the content of these two sections: 128-480px (64-600px WARN) (every gap out of the band at 1440px, top to bottom: 61px after "O que você procura?Q", 67px after "CasasMais espaço par") (SR-3)
- **one-section** — h2#next-step-title "Como podemos ajudar agora?": the screen at scroll 2441px (the top of section 6) shows 401px of section 7 and the heading of section 7 whole and the content of 2 sections, over 24px each beside section 6: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
- **one-section** — div.container > div.footer-grid > div.footer-intro > h2 "Imobflex": the screen at scroll 2940px (the top of section 7) shows 307px of section 8 and the heading of section 8 whole and the content of 2 sections, over 24px each beside section 7: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
- **one-section** — main#conteudo > section.container.section:nth-of-type(6) "Como podemos ajudar agora?Explore as opç": the screen at scroll 3220px (the top of section 8) shows 297px of section 7 and the content of 2 sections, over 24px each beside section 8: a screen shows one section (another may peek 8px, 24px WARN) (and 6 more like it: scroll 1800px, scroll 1097px, scroll 2700px) (SR-4)
- **one-heading** — h2#footer-properties "Encontre seu imóvel": the section holds 4 h2 headings: one per section, first in its .wrap (SR-5)
- **one-heading** — div.container.section > div.section-heading > div > h2 "Um novo endereço, muitas possibilidades": headings of two sections show whole on one screen at 21 of 65 scroll positions (32.3%; at scroll 1000, 1050, 1100, 1150px), here with "Encontre seu jeito de morar": at most 3% on a desktop (SR-5)
- **container-edges** — main#conteudo > section.hero.home-hero "Seu próximo lugar.Sua nova história.Da v": the content of section 1 runs 0px from the left and 0px from the right (read from its outermost blocks: no .wrap): the page's container starts at 40px; the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (SR-6)
- **container-edges** — header.topbar "ComprarAlugarSobre nósContatoMinha conta": the nav's content runs 17px from the left and 17px from the right (read from its outermost blocks: no .wrap): the page's container starts at 40px; the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (and 7 more like it: "O que você procura?Quero", "CasasMais espaço para vi", "Encontre seu jeito de mo") (SR-6)
- **container-edges** — a.skip "Ir para o conteúdo": a <a> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (SR-6)
- **container-edges** — header.topbar > div.container.header-inner > div.header-start > a.brand "Imobflex, início": "Imobflex, início" runs 17-167px, outside the container lines of the nav at 40-1400px: full width is for background layers and grounds only (SR-6)
- **container-edges** — div.container.header-inner > div.header-start > a.brand > img.header-brand-logo "Imobflex Imobiliária": "Imobflex Imobiliária" runs 17-167px, outside the container lines of the nav at 40-1400px: full width is for background layers and grounds only (and 4 more like it: "Escuro", "Imobflex, início", "Escuro") (SR-6)
- **container-edges** — h2#footer-privacy "Privacidade e escolhas": the h2 starts 1073px right of the container's left: every h1 and h2 starts on it, 2px either way (and 17 more like it: "Conte com a gente", x 509, x 470) (SR-6)
- **container-edges** — div.container.section > div.section-heading > div > h2 "Um novo endereço, muitas possibilidades": "Um novo endereço, muitas possibi" is set centred across 774px, over half the 1360px container: text that wide is set left (and 2 more like it: "Escolha uma região e con", "Fotografias ilustrativas") (SR-6)
- **nav-covers** — a.whatsapp-float: sits on top of the text "Quero alugar" while the page scrolls: part of the line shows beside it
- **nav-covers** — aside.chat-assistant "Precisa de ajuda?": sits on top of the text "Da busca à visita, com você." while the page scrolls: part of the line shows beside it
- **no-visual** — section.cookie-banner "Sua privacidade, suas escolhas": no picture, effect or mock in this section; a feature section needs a visual
- **no-visual** — main#conteudo > section.container.property-paths "Casas Mais espaço para viver Apartamento": no picture, effect or mock in this section; a feature section needs a visual
- **no-visual** — main#conteudo > section.container.section:nth-of-type(6) "Como podemos ajudar agora?": no picture, effect or mock in this section; a feature section needs a visual
- **off-grid** — section.cookie-banner > div.cookie-actions > button.btn.secondary:nth-of-type(1) "Recusar opcionais": left edge at 20px, 4px off the page margin at 16px (17 elements, like h1); 4 more in this section off the grid too (button.btn.secondary:nth-of-type(2) at 20px, h2#cookie-title at 20px, p at 20px, a at 20px)
- **contrast** — section.hero.home-hero > div.hero-copy > div.hero-actions > a.hero-link "Quero alugar": body text over a effect reads at 1.4:1 at its worst tenth (needs 4.5:1), on a busy ground
- **edge-left** — section.regions-section h3 "São Paulo": starts at x 72; the lines are 40 and the column starts
- **edge-left** — section.regions-section p "Da Vila Mariana a Pinheiros": starts at x 72; the lines are 40 and the column starts
- **edge-left** — section.regions-section h3 "Santo André": starts at x 532; the lines are 40 and the column starts
- **edge-left** — section.regions-section p "Descubra os espaços do ABC": starts at x 532; the lines are 40 and the column starts
- **edge-left** — section.regions-section h3 "Campinas": starts at x 992; the lines are 40 and the column starts
- **edge-left** — section.regions-section p "Novos planos no interior": starts at x 992; the lines are 40 and the column starts
- **screen-short** — section.hero.home-hero section.hero.home-hero "Seu próximo lugar.Sua nova histó": 654px tall; one screen under the nav is 900px
- **screen-short** — section.container.property-paths section.container.property-paths "CasasMais espaço para viverApart": 91px tall; one screen under the nav is 900px
- **screen-height** — section.container.property-paths section.container.property-paths "CasasMais espaço para viverApart": 91px, 0.10 screens; a section is exactly one or two (--h)
- **neighbour** — section.container.property-paths section.container.property-paths "CasasMais espaço para viverApart": framed, 50px of section.container.section section.container.section "Encontre seu jeito de morarExplo" shows
- **screen-short** — section.container.section section.container.section "Encontre seu jeito de morarExplo": 559px tall; one screen under the nav is 900px
- **screen-height** — section.container.section section.container.section "Encontre seu jeito de morarExplo": 559px, 0.62 screens; a section is exactly one or two (--h)
- **neighbour** — section.container.section section.container.section "Encontre seu jeito de morarExplo": framed, 153px of section.regions-section section.regions-section "Um novo endereço, muitas possibi" shows
- **screen-short** — section.regions-section section.regions-section "Um novo endereço, muitas possibi": 694px tall; one screen under the nav is 900px
- **screen-height** — section.regions-section section.regions-section "Um novo endereço, muitas possibi": 694px, 0.77 screens; a section is exactly one or two (--h)
- **neighbour** — section.regions-section section.regions-section "Um novo endereço, muitas possibi": framed, 50px of section.journey-section section.journey-section "Da busca à visita, com você.Veja" shows
- **screen-short** — section.journey-section section.journey-section "Da busca à visita, com você.Veja": 499px tall; one screen under the nav is 900px
- **screen-height** — section.journey-section section.journey-section "Da busca à visita, com você.Veja": 499px, 0.55 screens; a section is exactly one or two (--h)
- **neighbour** — section.journey-section section.journey-section "Da busca à visita, com você.Veja": framed, 58px of section.container.section section.container.section "Como podemos ajudar agora?Explor" shows
- **screen-short** — section.container.section section.container.section "Como podemos ajudar agora?Explor": 576px tall; one screen under the nav is 900px
- **screen-height** — section.container.section section.container.section "Como podemos ajudar agora?Explor": 576px, 0.64 screens; a section is exactly one or two (--h)
- **neighbour** — section.container.section section.container.section "Como podemos ajudar agora?Explor": framed, 308px of the footer shows
- **hero-fold** — section.hero.home-hero section.hero.home-hero "Seu próximo lugar.Sua nova histó": starts at y 308, not under the nav

## Avisos registrados

- **copy-headings** — div.container.section > ol.steps.journey-cards > li:nth-of-type(1) > h3 "Encontre seu espaço": the card title "Encontre seu espaço" names no product, part, place or section (3 card titles like it) (and 2 more like it: "Escolha um horário", "Converse com a equipe")
- **copy-buttons** — header.topbar > div.container.header-inner > nav.nav > a.btn.secondary "Minha conta": "Minha conta" does not start with a verb (book, buy, try, start, get, see...) (and 4 more like it: "Recusar opcionais", "Aceitar opcionais", "Consultar catálogo", "Precisa de ajuda?")
- **copy-actions** — section.hero.home-hero > div.hero-copy > div.hero-actions > a.btn "Explorar imóveis": 3 labels for one target /imoveis: "Explorar imóveis", "Ver todos os imóveis", "Consultar catálogo"
- **copy-actions** — (the page): the main action "Explorar imóveis" does not read word for word the same in the nav or hero and the closing section
- **busy-ground** — div.regions-grid > a.region-card:nth-of-type(2) > div > h3 "Santo André": text over a detailed part of a picture (its ground changes by 1.6 L* from one pixel to the next under the words) (and 1 more like it: "Campinas")
- **section-gaps** — main#conteudo > section.hero.home-hero / main#conteudo > div.container.search-strip: 53px between these sections, -26% against the median 72px
- **section-gaps** — main#conteudo > div.container.search-strip / main#conteudo > section.container.property-paths: 50px between these sections, -30% against the median 72px
- **section-gaps** — main#conteudo > section.container.property-paths / main#conteudo > section.container.section:nth-of-type(3): 90px between these sections, +26% against the median 72px
- **section-gaps** — section.cookie-banner / main#conteudo > section.hero.home-hero: uneven space at the edge of a band: 33px outside its edge, 86px inside it (the space on either side of a change of ground reads as one gap only when the two match)
- **photo-set** — div.container.header-inner > div.header-start > a.brand > img.header-brand-logo "image": 5 photographs in more than one look: lightness from 0.20 to 0.88; saturation from 0.15 to 0.59; warm and cool photographs mixed (b* -12 to +9); the odd one out is image
- **link-styles** — section.cookie-banner > div:nth-of-type(1) > a "Entenda os cookies e seus dados": text links in 3 looks: underline, regular (1, like "Entenda os cookies e"); underline, bold (2, like "Quero alugar"); border 1px, regular (4, like "Casas Mais espaço pa")
- **one-screen** — main#conteudo > section.container.section:nth-of-type(3) "Encontre seu jeito de morar": 4 sections are shorter than the screen, so the next one's heading or picture shows with them: "Encontre seu jeito de morar" is 559px of the 900px under the nav, and "Um novo endereço, muitas possi" shows below it ("Um novo endereço, mu", "Da busca à visita, c", "Como podemos ajudar ")
- **visual-caption** — main#conteudo > section.regions-section > div.container.section > p.region-note.muted "Fotografias ilustrativas. Os anúncios sã": a muted 14px line of 1 row sits 22px under the picture regions-abc.jpg: it reads as a caption: "Fotografias ilustrativas. Os anúncios sã..."; no caption or description under any image, render or visual (house rule)
- **skip-link** — a.skip:nth-of-type(1) "Ir para o conteúdo": the first Tab stop is "Ir para o conteúdo", not a skip link: a keyboard user tabs through the whole nav on every visit
- **share-meta** — head: the head lacks og:title, og:description, og:image, twitter:card, an icon, theme-color: a shared link shows no picture or title of its own
- **form-fields** — main#conteudo > div.container.search-strip > form.search-box: the form has no status line (role="status"): sending, sent and errors are never read out
- **section-air** — main#conteudo > section.container.property-paths / main#conteudo > section.container.section:nth-of-type(3): 67px of air between the content of these two sections: 128-480px (64-600px WARN) (SR-3)
- **section-air** — main#conteudo > div.container.search-strip "O que você procura?Quero comprarQuero al": the content fills 53.1% of the section's height (76 of 143px): 55% or more (40% WARN) (SR-3)
- **heading-scale** — section.container.section:nth-of-type(3) > div.section-heading > div > h2 "Encontre seu jeito de morar": h2 headings in 2 sizes, 24px ("Sua privacidade, suas es") to 28.8px (x1.20)
- **heading-scale** — section.container.section:nth-of-type(3) > div.properties > div.empty > h3 "O catálogo está temporariamente indispon": the h3s (22.4px) are only 1.29x smaller than the h2s (28.8px): one level a clear step (1.3x or more) below the other
- **busy-ground** — div.regions-grid > a.region-card:nth-of-type(1) > div > p "Da Vila Mariana a Pinheiros": text over a detailed part of a picture (its ground changes by 1.9 L* from one pixel to the next under the words) (and 2 more like it: "Santo André", "Campinas")
- **section-gaps** — main#conteudo > section.container.section:nth-of-type(6) / footer.footer: uneven space at the edge of a band: 56px outside its edge, 32px inside it (the space on either side of a change of ground reads as one gap only when the two match)
- **photo-set** — section.hero.home-hero > div.hero-brand-panel > div.hero-brand-lockup > img.hero-brand-logo "image": 3 photographs in more than one look: lightness from 0.20 to 0.88; saturation from 0.15 to 0.45; warm and cool photographs mixed (b* -7 to +7); the odd one out is image
- **photo-weight** — div.container.section > div.regions-grid > a.region-card:nth-of-type(2) > img "regions-abc.jpg": 3 photographs are 3x or more wider than drawn on the phone, with no srcset: regions-abc.jpg is 1280px (204 KB, lazy) for a 358px frame; on a phone it arrives late and its frame shows only its ground until then
- **fold-cut** — main#conteudo > section.hero.home-hero > div.hero-copy > h1 "Seu próximo lugar. Sua nova história.": a 42px line is sliced by the bottom of the first screen (11px of it below the fold)

## Preparação da imagem transparente

Ferramenta integrada imagegen, modo background-extraction; sem CLI ou chave de API. Resultado copiado para `frontend-imobflex/public/brand/imobflex-logo-transparent.png`. O arquivo original continua em `public/brand/imobflex-logo.png`. Alfa RGBA confirmado em 1774 × 887 px; resultado revisto no navegador em 1440 e 390 px, sobre o degradê definitivo. O PNG é servido via Next Image; não foram aplicados filtros de cor em CSS.

Prompt final:

> Use case: background-extraction. Edit target: the supplied ORIGINAL ImobFlex Imobiliária logo image. Remove ONLY its white/off-white background, including the white interior negative spaces, and output an actual transparent PNG with alpha. Preserve the EXACT existing logo: same red/carmesim roof and chimney, gold inner roof, four gold windows, gold swoosh, lettering 'ImobFlex', bottom text 'IMOBILIÁRIA' with correct accent and gold horizontal rules. Keep the exact original positions, proportions, typography, edges, gold/red gradients and all details. Do not redesign, reinterpret, redraw, add shadows or new elements. Do not include any webpage screenshot, white panel, checkerboard pixels or gradient background. Only the identical original isolated logo on a fully transparent background with clean antialiased edges. This is a precise background extraction for an existing company asset, not a new logo design.
