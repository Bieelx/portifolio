# Portfólio de Gabriel Araujo

Revisão de 20/12/2026 · [Site publicado](https://bieelx.is-a.dev/) · versão `62b88cc`

## Onde começar

Quem chega pela BlackTrunk deveria conseguir entender a migração para Shopify, ver a loja e conversar com Gabriel sem precisar voltar à home. Hoje, depois da galeria, a única ação em destaque leva ao próximo projeto. É a primeira mudança que eu testaria para gerar contatos.

Manteria a identidade visual, as sete capas, a galeria, os prêmios vinculados aos projetos e os trabalhos internos em segundo plano. A prioridade é encurtar o caminho entre uma necessidade, um exemplo e uma conversa.

## 1. Busca e navegação

| Prioridade | Evidência | Mudança e critério de aceite |
| --- | --- | --- |
| Alta | Ao abrir Forno diretamente e clicar no próximo projeto, o título muda para SusPredict. A URL canônica e a descrição continuam sendo da Forno. | Usar a mesma fonte de metadados no build e nas mudanças de rota. Acesso direto, clique, voltar e avançar devem produzir o mesmo título, descrição, canonical, Open Graph e Twitter. Testar também a volta à home. |
| Alta | O HTML inicial das dez URLs contém títulos próprios e uma raiz vazia. O conteúdo sem JavaScript é a mesma apresentação genérica em todas. | Pré-renderizar a home e as nove páginas com Vite e React. Entregar título visível, resumo, links e conteúdo principal no HTML. Evitar que a animação inicial mantenha o conteúdo invisível antes da hidratação. |
| Alta | Uma URL inventada respondeu HTTP 200 e recebeu os metadados da home. | Trocar a regra global de reescrita por uma página 404 real para endereços desconhecidos. Testar também um projeto inexistente e preservar as rotas válidas. |
| Média | Português e inglês usam a mesma URL. O HTML estático começa em português mesmo quando a interface abre em inglês. | Se houver interesse em buscas internacionais, criar versões em /en/ com títulos, descrições, canonical próprio e hreflang recíproco. O seletor deve levar à tradução do mesmo projeto. |
| Média | O mesmo JSON-LD Person aparece em todas as páginas. | Manter a identidade de Gabriel e descrever cada projeto como obra com nome, imagem e autoria ou colaboração real. Evitar atribuir autoria exclusiva em projetos de equipe. |

O [sitemap publicado](https://bieelx.is-a.dev/sitemap.xml) inclui a home e os nove projetos. Todos responderam 200 e tinham canonical correspondente ao abrir diretamente. O [robots.txt](https://bieelx.is-a.dev/robots.txt) permite rastreamento. O Google executa JavaScript. A pré-renderização reduz essa dependência e torna o conteúdo disponível antes de carregar o aplicativo. [Orientações do Google sobre JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) e [sites multilíngues](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites).

## 2. Textos prontos para testar

**Abertura**

> Gabriel Araujo · Desenvolvedor full stack
>
> Crio lojas virtuais, aplicativos e automações.
>
> Cuido do design, do desenvolvimento e das integrações que fazem o produto funcionar no dia a dia.

Usar “Ver projetos” e “Conversar sobre um projeto”. Manter os três serviços visíveis. Hoje, com movimento reduzido, a primeira expressão fica fixa e as outras duas somem visualmente. Deixar a troca de projetos como movimento principal da abertura.

**Sobre**

> Sou o Gabriel, desenvolvedor full stack formado em Sistemas de Informação pela FIAP. Gosto de entender como as pessoas trabalham antes de desenhar a primeira tela.
>
> Na BlackTrunk, transformei recordes de treino em uma forma de liberar produtos exclusivos. No SusPredict, trabalhei da coleta de dados ao painel que ajuda gestores de saúde a acompanhar o estoque.
>
> Fora do código, gosto de treinar, jogar e tomar café.

**Contato**

> Bora construir algo junto?
>
> Me conte o que você quer criar, para quem e qual prazo tem em mente.

Manter “E-mail” como botão principal. Adicionar um atalho para copiar o endereço em dispositivos sem cliente de e-mail configurado. Nos projetos, usar um assunto preenchido com o nome do projeto, sem enviar mensagens automaticamente. Manter “Próximo projeto” como ação secundária.

### Títulos sugeridos para as dez URLs

| Página | Título |
| --- | --- |
| Início | Gabriel Araujo — Desenvolvedor full stack em React e Python |
| BlackTrunk | BlackTrunk — Migração de loja para Shopify Hydrogen · Gabriel Araujo |
| Forno | Forno — Cardápio digital para pizzarias · Gabriel Araujo |
| SusPredict | SusPredict — Painel de saúde com dados do DATASUS · Gabriel Araujo |
| NeuroBalance | NeuroBalance — App de bem-estar em React Native · Gabriel Araujo |
| Nexus | Nexus — App de segurança digital em Flutter · Gabriel Araujo |
| Innovate IT | Innovate IT — Sistema de gestão em React e Spring Boot · Gabriel Araujo |
| OceanSense | OceanSense — Denúncias de poluição marinha · Gabriel Araujo |
| Mondrian | Mondrian — Biblioteca de gráficos em React · Gabriel Araujo |
| Monitor de Lojas | Monitor de Lojas — Automação em Python · Gabriel Araujo |

**Descrição da home**

> Conheça o trabalho de Gabriel Araujo, desenvolvedor full stack. Veja lojas em Shopify, aplicativos e automações em Python e entre em contato.

Os títulos são propostas editoriais. O Google pode escolher outros trechos para exibição. [Guia de títulos da Pesquisa Google](https://developers.google.com/search/docs/appearance/title-link).

## 3. Design e conteúdo dos projetos

- **Primeira tela.** No celular, a capa da BlackTrunk aparece no carrossel e novamente no começo da vitrine. Usar um detalhe do ranking no carrossel e manter a capa na vitrine. Dar controle manual e pausa à rotação.
- **Vitrine.** Trocar “Trabalho” por “Projetos”. Usar o espaço dos selos repetidos para identificar “Loja Shopify”, “Cardápio digital” e “Aplicativo”. Preservar o prêmio e o rótulo de demonstração da Forno.
- **BlackTrunk.** Levar a imagem do ranking para perto da explicação dos recordes. Mostrar a página de produto e o carrinho em sequência. Evitar alegar aumento de conversão sem medição.
- **Forno.** Abrir com a escolha de dois sabores e o cálculo do preço. Manter explícito que o fluxo demonstrativo termina na prévia da mensagem.
- **SusPredict.** Mostrar primeiro o painel de insumos e depois os alertas. Deixar o login para o fim. Preservar a distinção entre dados históricos e estoque fictício.
- **Nexus e NeuroBalance.** Abrir a galeria com cursos e desafio no Nexus, resumo do dia e check-in no NeuroBalance. Explicitar a contribuição individual assim que confirmada.
- **Innovate IT e OceanSense.** Destacar o controle de gastos e a denúncia anônima. Distinguir funcionalidades entregues das propostas de monitoramento futuro.
- **Trajetória.** Em 390 × 844, a página mediu 10.090 px. Trajetória ocupou 2.933 px e contato começou em 9.686 px. Há atalhos no topo. Manter experiências abertas, resumir tecnologias e agrupar certificados em uma lista expansível. Levar a redução de cinco horas para 15 minutos ao projeto e à experiência correspondente.
- **Compartilhamento.** A imagem da home ainda anuncia “Fullstack Developer / Data & AI / Analytics”. Alinhar a imagem aos serviços da abertura, usando o nome e dois recortes das interfaces reais.

## 4. Desempenho e acessibilidade

Uma execução do Lighthouse 12.8.2 por perfil na home publicada. Resultados de laboratório variam e não representam a experiência de todos os visitantes.

| Medida | Celular | Desktop |
| --- | ---: | ---: |
| Desempenho | 78 | 96 |
| Acessibilidade | 96 | 96 |
| Boas práticas | 100 | 100 |
| SEO técnico automatizado | 100 | 100 |
| Tempo até a exibição do maior elemento (LCP) | 4,8 s | 1,2 s |
| Tempo total de bloqueio | 60 ms | 0 ms |
| Instabilidade visual (CLS) | 0 | 0 |

O Lighthouse identificou a frase de abertura como maior elemento no celular. A folha de estilos do Google Fonts bloqueou a renderização. As quatro capas iniciais transferiram cerca de 357 kB juntas.

1. Exibir o texto principal imediatamente, sem aguardar a entrada animada da página. Testar a fonte local em WOFF2 e medir novamente.
2. Priorizar a primeira capa. Carregar as demais depois da primeira pintura e oferecer versões menores para celular.
3. Corrigir o nome acessível do seletor para incluir o texto visível, como “EN — Mudar idioma para inglês”. Conferir o contraste durante a troca de palavras. O alerta ocorreu na transição e não comprova contraste insuficiente em repouso.
4. Repetir três medições por perfil nas mesmas condições. Comparar medianas. Verificar navegação por teclado, movimento reduzido, temas e abertura direta dos projetos.

## 5. Como medir se as mudanças funcionaram

O acesso público não permite confirmar quais URLs estão indexadas, suas posições ou a quantidade de contatos recebidos.

- No [Google Search Console](https://developers.google.com/search/docs/monitor-debug/search-console-start), registrar os últimos 28 dias por página, consulta e dispositivo. Separar buscas por nome das buscas por serviço. Inspecionar home, BlackTrunk e Forno e verificar a URL canônica escolhida pelo Google.
- Comparar com os 28 dias após o novo rastreamento. Acompanhar impressões, cliques e taxa de cliques. Registrar a data de cada mudança.
- Medir abertura de projeto, clique no e-mail e clique no LinkedIn por página de origem. Não coletar o conteúdo da mensagem. Contar conversas recebidas separadamente. Um clique não confirma o envio.
