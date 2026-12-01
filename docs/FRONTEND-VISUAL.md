# Evolução visual — 25/11/2026

Direção: a busca por um endereço em São Paulo. Fotografia de sala na abertura,
busca logo abaixo e atalhos por tipo de imóvel antes do catálogo. As cidades
funcionam como destinos de busca, sem números comerciais ou depoimentos inventados.

Paleta clara: carmesim #9B1536, vinho #6E1028, dourado #B58A32, branco #FFFFFF,
grafite #242424 e cinza #F3F4F6. Tema escuro: fundo #10141D, superfície #191F2B,
texto #F1F4FA, carmesim #9B1536 e dourado #DFBA67. Manrope nos títulos
e DM Sans na interface. Conteúdo em container de até 1440 px.

Estrutura: cabeçalho → abertura com fotografia e chamada → busca → tipos de
imóvel → seis novidades → cidades → orientação para visita → acesso ao catálogo.
Títulos de seção centralizados; textos dos cards e formulários alinhados à esquerda.
Revisão do briefing: preservada a identidade existente; trocados os blocos genéricos
por atalhos reais de busca, sem estatísticas promocionais.

A logo oficial enviada pelo usuário aparece no cabeçalho, pelo componente
`BrandLogo.jsx`, com a variante transparente em ambos os temas. O original está
preservado em `public/brand/imobflex-logo.png`; Next Image gera versões menores.
O link da marca também tem fundo transparente, sem caixa branca no modo escuro.
O cabeçalho usa margens menores e compensa o espaço lateral do arquivo,
aproximando a marca da esquerda sem cortar o desenho. A pedido do
usuário, a abertura voltou à fotografia original `hero.jpg` e ao fundo neutro,
sem a logo grande nem degradê carmesim. Texto e foto permanecem no container
de até 1440 px, com colunas iguais a partir de 768 px e empilhadas abaixo disso.
O recuo do texto não usa a largura total da janela; zoom reduzido e telas largas
não espremem o título. A foto ocupa a metade direita e toda a altura da faixa,
sem espaço entre colunas, margens internas ou cantos arredondados. No celular,
aparece abaixo do texto em quadro 4:3. `cover` preenche o espaço sem esticar.
O fundo e os textos seguem novamente os tokens dos temas claro e escuro.

As áreas de ação do tema escuro (botões, chat, chamada final e rodapé) usam o
mesmo carmesim #9B1536 e texto branco. O vinho #6E1028 fica reservado ao hover.
Texto de links, preços e ícones usa `--accent-foreground`, dourado #DFBA67 no
escuro e carmesim no claro. O foco tem token próprio, `--focus-ring`. Separar
cor de fundo e cor de texto evita clarear os botões para rosa para obter contraste.

O encerramento da home tem três etapas em cartões, seguidas de dois caminhos:
explorar os imóveis e conversar com a equipe. Títulos centralizados apresentam
as seções; o conteúdo de cada cartão fica alinhado à esquerda. O rodapé carmesim
separa a apresentação da marca e três grupos de links: imóveis, atendimento e
privacidade. O aviso do piloto fica abaixo de um divisor, separado do texto
comercial. Grades empilham no celular, usam duas colunas no tablet e três etapas
e quatro grupos de rodapé no desktop. Foco visível, alvos de 44 px e preferência
de movimento reduzido são preservados.

As fotografias de imóveis e regiões ocupam quadros 4:3 e usam `object-fit: cover`;
a logo usa altura automática e `object-fit: contain`. As imagens não são esticadas:
o quadro pode recortar bordas da fotografia para manter o encaixe. A grade de
regiões usa uma coluna no celular, duas no tablet e três no desktop. No tablet,
o terceiro cartão fica centralizado com o mesmo tamanho dos outros dois.

`interactive-motion.css` centraliza a resposta das caixas clicáveis: imóveis,
regiões, atalhos, cartões de navegação, indicadores vinculados, botões e filtros.
Hover eleva 3 px e aproxima as fotografias em 3%, somente com mouse preciso.
O clique comprime a elevação dos botões; caixas informativas não recebem movimento.
Foco por teclado recebe destaque equivalente e mantém seu anel visível.
Movimento reduzido desativa elevação, zoom e transições. Grades: uma coluna até
640 px, duas de 641 a 1024 px e três no desktop.
O menu móvel e o tema permanecem acessíveis no cabeçalho. A preferência de tema
fica no cookie funcional imobflex-theme por seis meses; renderização no servidor
usa a escolha para evitar mudança de tema após carregar a página.

Os filtros do catálogo começam recolhidos em celulares e tablets e abertos no
desktop. O usuário pode expandir/recolher o formulário pelo controle nativo
`details/summary`, inclusive pelo teclado.

A seta fica no canto superior esquerdo das páginas públicas e dos painéis,
exceto na home. É um link direto para `/`, independentemente do histórico ou
dos filtros. Não grava mais indicadores de navegação no sessionStorage.
O acionador do assistente fica à esquerda do WhatsApp, alinhado na mesma linha,
com espaço entre os dois. O painel de conversa abre acima dos acionadores e
permanece dentro da tela, inclusive em 320 px.

## Catálogo de demonstração

O perfil Spring `demo` executa CuratedDemoSeeder após os seeds anteriores.
Adiciona 12 exemplos e atualiza os 13 originais quando ainda correspondem aos
dados iniciais e não possuem edição auditada por usuário. Não recria exemplos
apagados nem altera imóveis cadastrados por usuários. O marcador
DEMO_CURATED_SP_25 impede repetição. Fotografias anteriores ficam no armazenamento
para evitar remoção de arquivos que possam ter outros vínculos.

Os 25 exemplos possuem capas distintas. Os outros dois enquadramentos de cada
galeria são recortes da própria fotografia ilustrativa, sem misturar casas de
anúncios diferentes. Endereços de referência (logradouro, bairro, cidade e CEP)
foram consultados no ViaCEP; o número é s/n. As descrições deixam claro que não
há uma unidade real em oferta. Fontes e hashes em
backend-imobflex/src/main/resources/demo/curated/sources.json.

Preparação reproduzível: `python backend-imobflex/scripts/prepare-curated-demo.py`
(Pillow necessário). O funcionamento da aplicação não depende de baixar fotos,
consultar o ViaCEP nem acessar o Unsplash em tempo de navegação.
