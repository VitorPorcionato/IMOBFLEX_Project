# Fotografias ilustrativas

Fotos provenientes do CDN Unsplash, baixadas em 13/10/2026 para o piloto. Não representam imóveis efetivamente comercializados. O seed e o rodapé identificam a demonstração.

- https://images.unsplash.com/photo-1600210492486-724fe5c67fb0
- CDN: https://images.unsplash.com/photo-1600596542815-ffad4c1539a9
- CDN: https://images.unsplash.com/photo-1600607687939-ce8a6c25118c

Antes da operação real, substituir pelas fotografias autorizadas da imobiliária. Fontes ativas DM Sans e Manrope distribuídas pelos pacotes @fontsource, com licenças incluídas nos pacotes. Ícones Lucide.

## Marca da empresa e fotografia de abertura

A logo oficial foi fornecida pelo usuário em 25/11/2026 e copiada sem alterações
para `frontend-imobflex/public/brand/imobflex-logo.png`. SHA-256:
`9ADB4289178299B67A244A9436755102C29CA308C53FB0E2B7CD9FD5FA33A8D3`.
O componente `BrandLogo.jsx` usa Next Image para servir versões otimizadas,
com dimensões intrínsecas 1774 × 887 e texto alternativo. A logo substitui o
monograma provisório no cabeçalho; o PNG não recebe filtros de cor.
Uma variante com transparência real, `public/brand/imobflex-logo-transparent.png`,
foi extraída com a ferramenta integrada imagegen (modo background-extraction)
para uma proposta anterior de abertura. Tem 1774 × 887 px em RGBA, com alfa
entre 0 e 255. É utilizada no cabeçalho nos dois temas, com o link de fundo
transparente, eliminando a caixa branca no modo escuro. Não é exibida como
imagem de abertura. Prompt e validação históricos em HOME-BRAND-REVIEW.md. O usuário solicitou
retomar a fotografia original `public/hero.jpg`, agora novamente na abertura,
com fundo neutro e sem a logo grande ou degradê carmesim.

## Catálogo atualizado em 25/11/2026

25 fotografias distintas, distribuídas localmente em
`backend-imobflex/src/main/resources/demo/curated/cover-*.jpg`.
URLs de origem, endereços consultados no ViaCEP e hashes SHA-256 estão em
`demo/curated/sources.json`. A lista é produzida por
`backend-imobflex/scripts/prepare-curated-demo.py`.

A fotografia de campo usada no exemplo de terreno em Indaiatuba é de
Alexander Grey: https://unsplash.com/photos/green-grass-field-fSlCxR0dnZY
(Unsplash License). Todas as imagens representam cenários ilustrativos e não
fotografias dos logradouros informados. Galerias usam a fotografia própria do
exemplo e dois recortes de detalhe; não são três ambientes comprovados do imóvel.
Os recortes são produzidos pelo seed, com miniaturas de 640 px.

As três imagens de regiões na home são cópias locais do conjunto ilustrativo.
Nenhuma fotografia exige carregamento do CDN externo pelo visitante.
