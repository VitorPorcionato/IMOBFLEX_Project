# Responsividade e movimento — 25/11/2026

Atualização posterior: por solicitação do usuário, a abertura voltou à foto
original e ao fundo neutro, sem a logo grande e sem degradê carmesim. O container
responsivo, os quadros 4:3 e os efeitos nos cartões foram preservados. O teste
de regressão passou a verificar a foto de abertura, em vez da logo nessa área.
As descrições do degradê abaixo documentam a etapa anterior.

Novo ajuste solicitado: a fotografia ocupa a metade direita e toda a altura da
abertura a partir de 768 px, sem espaço entre colunas ou cantos arredondados.
O container continua limitado a 1440 px; no celular, a foto fica abaixo do texto.
O teste verifica divisão de 50%, ausência de espaço, borda reta e preenchimento
com `cover` entre 320 e 6144 px. O recorte da foto é intencional, sem esticá-la.
Essa versão passou no teste de regressão em Chromium, Firefox e WebKit.

No tema escuro, áreas sólidas de ação usam carmesim #9B1536 e texto branco.
Botões principais, assistente, cartão final e rodapé têm o mesmo RGB após a
transição de tema. O vinho #6E1028 é reservado ao hover. Texto de links/ícones
e foco têm tokens separados, dourados no escuro, preservando o contraste.
Os antigos tokens rosa #F493AF/#FFB4C9 foram removidos. O cabeçalho usa o PNG
transparente existente e fundo transparente nos dois temas, inclusive ao
alternar o tema sem recarregar a página.

Build aprovado; lint sem erros e com os três avisos anteriores da biblioteca.
O teste de troca de tema valida cores, transparência, teclado e persistência;
o teste Axe de home, catálogo, login e privacidade passou nos temas claro/escuro
em 320 e 1440 px. Capturas da abertura em 1440 px nos dois temas e em 800 px
no tema claro foram inspecionadas.

## Problema e correção

O recuo da chamada principal usava `100vw`, enquanto o restante do site era
limitado a 1440 px. Isso espremia o título em telas largas e com zoom reduzido.
O teste de regressão reproduziu quatro linhas no título a 1920 px antes da correção.

A faixa de abertura agora tem um único degradê, aplicado à seção inteira.
Texto e logo compartilham um container centralizado com largura máxima de
1440 px, colunas iguais no desktop e conteúdo empilhado até 1024 px.
O título tem tamanho fluido com limite, sem recuo calculado pela janela.
No celular, os botões principais ficam empilhados. A faixa mantém texto
escuro sobre o degradê claro nos dois temas para preservar o contraste.

Fotos de regiões e imóveis usam quadros 4:3 e `object-fit: cover`; a logo usa
altura automática e `contain`. O recorte das bordas das fotos é intencional,
sem esticar a imagem. A grade de regiões usa 1/2/3 colunas; o terceiro cartão
fica centralizado no tablet, com a mesma largura dos outros dois.

## Movimento nas caixas clicáveis

`interactive-motion.css` reúne as transições de imóveis, regiões, atalhos,
cartões de ação, indicadores com link, botões, navegação lateral, paginação,
perfis e filtros. Elevação de 3 px, sombra e zoom de 3% nas fotos respondem
ao mouse. Botões recuam para 1 px ao pressionar. Caixas informativas ficam
paradas. Não há JavaScript novo, inclinação ou animação contínua.

Mouse preciso e preferência por movimento são condições para o hover.
Movimento reduzido desativa transições, elevação e zoom. O foco por teclado
mantém seu anel, inclusive nos cartões. Botões desabilitados não recebem hover.

## Evidências

- Regressão aprovada em Chromium, Firefox e WebKit nas larguras
  320, 640, 768, 1024, 1440, 1920, 3840 e 6144 px: sem rolagem horizontal,
  sem compressão do título no desktop, logo com proporção original e fotos
  preenchendo seus quadros com `cover`.
- Teste existente de acessibilidade aprovado no Chromium: home, catálogo,
  login e privacidade em 320/1440 px, temas claro e escuro; sem violações
  detectadas pelo Axe nos critérios WCAG A/AA selecionados.
- Conferência direta de hover em regiões, atalhos, cartões finais, botão
  principal e tema: translação -3 px; foto em escala 1,03; preferência por
  movimento reduzido desativou transformações; foco de teclado com anel de 3 px.
- Capturas da home em 1440, 390 e 6144 px. A captura de 6144 px foi reduzida
  apenas para inspeção, reproduzindo o aspecto de uma janela com zoom reduzido.
- Build aprovado; lint com zero erros e três avisos anteriores na biblioteca
  visual. O teste de regressão foi repetido no Chromium após os ajustes finais.

## Limites da verificação

O backend estava desligado. Foram verificadas as fotografias públicas de
regiões; os anúncios integrados não foram carregados nesta execução. O mesmo
tratamento de proporção e movimento foi aplicado ao componente PropertyCard.
Painéis privados não foram revalidados com sessão autenticada nesta alteração.
Os testes de dimensões maiores verificam o viewport CSS equivalente ao zoom
reduzido; não automatizam o controle de zoom da interface de cada navegador.

A verificação ampla anterior da skill permanece com apontamentos editoriais
em HOME-BRAND-REVIEW.md. Não foi apresentada como aprovação integral da
aplicação. Esta revisão registra os testes específicos de responsividade e
movimento; não substitui uma auditoria completa de acessibilidade.
