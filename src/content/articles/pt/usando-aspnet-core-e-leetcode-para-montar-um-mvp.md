---
lang: "pt"
translationKey: "clrzjx8mo0002jv082tt4ucfw"
containerName: "Using ASP.NET Core and LeetCode to Build an MVP"
slug: "usando-aspnet-core-e-leetcode-para-montar-um-mvp"
category: "Cases"
title: "Usando ASP.NET Core e LeetCode para montar um MVP"
publishedAt: "2024-01-29T05:25:00Z"
lastModified: "2024-01-29T08:25:00Z"
authorName: "Pietro Bondioli"
excerpt: "Neste artigo, mergulho na jornada de desenvolver um MVP usando ASP.NET Core e integrando conceitos do LeetCode em aplicações do mundo real. Começando com uma introdução às necessidades do projeto e aos requisitos do cliente, eu navego pela organização estratégica da solução, enfatizando a eficácia do .NET Core e a aplicação prática dos princípios de estrutura de dados e algoritmos aprendidos no LeetCode."
imageUrl: "/assets/articles/19-using-aspnet-core-and-leetcode-to-build-an-mvp/cover-image.jpg"
imageAlt: "A imagem exibe duas versões musculosas do mascote da Doge coin, cada uma com um logotipo distintivo sobreposto no rosto. À esquerda, o logotipo do .NET Core cobre o rosto do mascote, enquanto à direita, o rosto está sobreposto com o logotipo do site LeetCode. Esse trocadilho visual sugere que tanto o .NET Core quanto o LeetCode são ferramentas robustas e poderosas para desenvolvedores."
legacyClaps: 0
---

# Usando ASP.NET Core e LeetCode para montar um MVP

## Introdução

Há alguns meses atrás fui alocado para montar um projeto MVP para um cliente, a ideia era que o projeto fosse feito no menor tempo possível e da maneira mais enxuta que desse e, claro, sempre visando o objetivo principal que era resolver a dor deste cliente. Até ai nada especial, apenas mais do mesmo, mas se fosse realmente este o caso eu não estaria escrevendo este artigo. Nesta mesma época eu estava revendo conceitos de estrutura de dados e havia começado a praticar leetcode diariamente, para minha surpresa ao contrário do que muitos dizem, eu apliquei os conceitos aprendidos em um código real muito antes do que esperava. Então, neste artigo, além de falar sobre leetcode, eu também pretendo mostrar como e porque o .NET Core é uma ótima opção para MVPs (vou tentar não ser enviesado, prometo. ~~eu te amo .NET Core~~).

## Antes de começar

Antes de começar a falar sobre o projeto em si, gostaria de dar algumas explicações e fazer alguns disclaimers:

- Leetcode é um site que contém centenas de problemas de algoritmos e estrutura de dados, a ideia é que você resolva estes problemas utilizando a linguagem de sua preferência, e que você faça isso diariamente. O site é gratuito e você pode acessá-lo [aqui](https://leetcode.com/).
- Para revisar os conceitos de estrutura de dados eu assisti o curso (The Last Algorithms Course You'll Need)[https://frontendmasters.com/courses/algorithms/] do Primeagen (foi algo novo para mim, já que quando preciso aprender algo novo, o formato de conteúdo em vídeo não é o meu preferido).
- [MVP](https://www.productplan.com/glossary/minimum-viable-product/) significa Minimum Viable Product, ou seja, um produto mínimo viável, a ideia é que você entregue um produto enxuto desde que cumpra todos os requisitos estabelecidos para o produto.

## O projeto

O projeto em si tinha um escopo bem definido, as dores e necessidades do cliente eram claras, para que fique mais fácil de enxergar irei contextualizar:

- O cliente possuia milhares de atendentes, com uma hierarquia constituida por atendentes, gerentes, supervisores e as filas de atendimento.
- A solução estava atrelada a um chatbot, a ideia era lidar com os usuários deste cliente, cada usuário a ser atendido seria direcionado para um desses atendentes, e cada atendente possuía: um limite de usuários que ele poderia atender simultaneamente, um nível de prioridade e um horário de trabalho.

Dado este cenário, os requisitos eram:

- O chatbot deveria ser capaz de direcionar os usuários para os atendentes de acordo com o nível de prioridade, horário de trabalho e número de usuários que o atendente já havia atendido.
- Além disso o número de atendimentos sendo feitos abaixo de cada gerente deveria sempre ficar equilibrado, ou seja, independente do número de atendentes que cada gerente possuia, o número de atendimentos total dos atendentes abaixo de cada gerente deveria ser o mesmo.
- Os supervisores e gerentes deveriam ser capazes de visualizar em tempo real o número de atendimentos sendo feitos por cada atendente abaixo deles, além de poderem ver/editar/deletar os mesmos.

## Ok, e como a solução foi organizada?

A solução inicialmente contava com 4 serviços:

- ChatBot: Responsável por receber as mensagens dos usuários, guiá-los através de um fluxo e direciona-los para os atendentes (baseado na decisão da API).
- API Rest .NET Core: Responsável por processar toda a lógica de filas, tomar decisões e persistir os dados.
- Banco de dados: Responsável por persistir os dados.
- Front-end: Responsável por exibir os dados para os supervisores e gerentes.

### API Rest .NET Core

Antes de qualquer coisa, eu sei que você, desenvolvedor, quer saber logo de cara a estrutura do projeto, ferramentas e libraries utilizadas, etc. Então aqui está: a API foi desenvolvida utilizando .NET Core, e possuí uma estrutura inspirada pela Clean Architecture, sendo uma Solution com os seguintes projetos:

- Api: Responsável por conter os Controllers e as configurações da API (Autenticação, Autorização, Middlewares, etc)
- Application: Responsável por conter os DTOs (Data Transfer Objects), Interfaces e a implementação dos serviços que contém a lógica de negócio
- Application.UnitTests: Responsável por conter os testes unitários da Application
- Application.FunctionalTests: Responsável por conter os testes funcionais da Application
- Services: Responsável por conter serviços externos e as implementações das interfaces de infraestrutura (como por exemplo, o serviço de envio de e-mails, o database context, etc)
- Services.IntegrationTests: Responsável por conter os testes de integração da Services
- Models: Responsável por conter as entidades do banco de dados, modelos de dados e enums

As libs utilizadas foram em sua maioria as libs que fazem parte do ecossistema do .NET Core, mas também foram utilizadas algumas libs de terceiros:

- [EntityFrameworkCore](https://www.nuget.org/packages/Microsoft.EntityFrameworkCore): Para persistência de dados
- [MediatR](https://www.nuget.org/packages/MediatR): Para implementação do padrão mediator
- [RedLock.net](https://github.com/samcook/RedLock.net): Para implementação do semáforo
- [AutoMapper](https://www.nuget.org/packages/automapper/): Para mapeamento de DTOs para entidades e vice-versa
- [FluentValidation](https://www.nuget.org/packages/FluentValidation): Para validação de DTOs
- [RestEase](https://www.nuget.org/packages/RestEase): Para chamadas HTTP
- [Swashbuckle](https://www.nuget.org/packages/Swashbuckle): Para documentação da API
- [xUnit](https://www.nuget.org/packages/xunit): Para testes unitários
- [Moq](https://www.nuget.org/packages/Moq): Para mocks
- [FluentAssertions](https://www.nuget.org/packages/FluentAssertions): Para assertions
- [Serilog](https://serilog.net/): Para logging

Sobre a autenticação, como a API servia para 2 propósitos distintos (porém complementares), a API foi implementada com dois tipos de autenticação diferentes, para as chamadas que eram feitas apenas pelo chatbot (rotas de tomada de decisão) as rotas era protegidas por uma api key e por um gateway que filtra ips, para as chamadas feitas pelo frontend foi usado jwt com refresh tokens para que os usuarios tivessem acesso limitado aos dados de acordo com sua fila/cargo.

### React e o front-end

Como o frontend não é o foco deste artigo, irei apenas descrever as tecnologias utilizadas para saciar a sua curiosidade. Entao vamos lá, o front-end foi construido utilizando React e Typescript, juntamente com diversas libs que são padrão no ecossistema do react, como por exemplo:

- [vite](https://vitejs.dev/): Um bundler extremamente rápido e simples de configurar
- (tailwindCSS)[https://tailwindcss.com/]: Um framework de CSS que utiliza classes utilitárias
- [axios](https://github.com/axios/axios): Um cliente HTTP
- [react-router-dom](https://reactrouter.com/en/main): Uma lib para gerenciamento de rotas
- [react-query](https://tanstack.com/query/latest/): Uma lib para gerenciamento de cache e chamadas HTTP (praticamente facilita a syncronização de dados entre o front-end e o back-end)
- [react-hook-form](https://react-hook-form.com/): Uma lib para lidar com formulários
- [zustand](https://github.com/pmndrs/zustand): Uma lib para gerenciamento de estados globais ou locais, facilitando a comunicação entre componentes, e também a integração com APIs como localStorage e sessionStorage
- [vitest](https://vitest.dev/): Uma lib para testes unitários
- [cypress](https://www.cypress.io/): Uma lib para testes end-to-end

### Banco de dados

O banco de dados utilizado foi um baseado em SQL, e a escolha foi feita levando em consideração:

- A estrutura dos dados era bem definida desde o inicio e não iria mudar com frequência.
- O sistema era baseado em transações, e não em consultas.
- A consistência dos dados era importante.

Dessa maneira, o banco de dados escolhido foi o PostgreSQL, que era o banco de dados que melhor se encaixava no cenário e o mais familiar para a equipe.

## Onde entra o LeetCode?

Ok, agora que você já sabe como a solução foi organizada, vamos falar sobre o LeetCode, como foi que eu apliquei os conceitos aprendidos no LeetCode em um projeto real? Bom, para encontrar a resposta para esta pergunta, vamos analisar o problema que eu tinha em mãos:

- Tínhamos uma lista de agentes que estavam organizados em uma estrutura de prioridade (neste caso em 2 níveis de prioridade: prioridade dos gerentes e, após isso, a prioridade dos atendentes abaixo destes).

Tendo isso em mente, ao buscarmos por estruturas de dados que se encaixam neste cenário, a primeira que vem a mente é a [Fila de Prioridade (Priority Queue) usando uma Heap Binária (Binary Heap)](https://www.geeksforgeeks.org/priority-queue-using-binary-heap/). A Heap Binária é uma estrutura de dados que nos possibilita acessar o elemento de maior prioridade em O(1), e também nos possibilita inserir e remover elementos em O(log n). Ou seja, a Heap Binária é uma estrutura de dados perfeita para este cenário.

Assim que o caminho a ser seguido foi estabelecido, o próximo passo foi implementar a estrutura de Heap de maneira customizada (para definir, por exemplo, qual é o método que define a prioridade de cada elemento), e também para definir como os elementos são inseridos e removidos da Heap. Note que tendo as ferramentas certas à disposição, a solução pode ser implementada de maneira simples e rápida levando em consideração a eficiência já de início.

## O primeiro problema: Múltiplas instâncias e Chamadas simultâneas para a mesma fila

Com tudo implementado e aparentemente funcionando, agora é só testar e entregar, certo? Errado. Como foi dito no início, o projeto deveria ser escalável, e a API deveria ser capaz de lidar com múltiplas instâncias, e também com chamadas simultâneas para a mesma fila. Então, como resolver este problema?

Bom, a primeira coisa que eu fiz foi implementar um [semáforo (lock)](https://www.geeksforgeeks.org/semaphores-in-process-synchronization/) para impedir que mais de uma decisão fosse tomada ao mesmo tempo, e também para impedir que mais de uma chamada fosse
feita ao mesmo tempo para a mesma fila. Porém isso ainda não foi o suficiente, pois ainda haviam dois problemas:

- O custo de memória para manter as estruturas de Heap em memória em todas as instâncias seria alto.
- Ainda seria necessário implementar um mecanismo de sincronização entre as instâncias para que os heaps fossem mantidos atualizados em todas as instâncias, isso iria gerar um re-trabalho e uso de computação desnecessário.

No final, para resolver este problema, foi utilizado um banco Redis para armazenar de maneira crua o estado atual do heap de cada fila, e também para armazenar o semáforo de cada fila. Dessa maneira, todas as instâncias estavam sincronizadas, e o custo de memória foi reduzido.

## As maravilhas do .NET Core

Se você prestou bem atenção, você deve ter percebido que o artigo praticamente não fala sobre detalhes de implementação, e isso não foi por acaso. A verdade é que o .NET Core é uma plataforma incrível para desenvolvimento de aplicações, pois ele provê para nós desenvolvedores uma série de ferramentas completas, robustas e flexíveis - facilmente configuráveis (cof cof java), e com uma documentação incrível - que nos possibilitam desenvolver soluções complexas e escaláveis usando uma abordagem simples e eficiente.

- Autenticação e Autorização? Foram necessários 1 arquivo para configurar o attribute que lida com a key authentication, e 1 modelo no banco de dados + 20 linhas de setup para configurar o JWT.
- Banco de dados? Bastou apenas declarar as entidades da minha aplicação, adicionar 5 linhas de configuração no startup e gerar as migrations, com isso já era possível fazer uso dos repositories e do database context.
- Cache? Em algumas linhas o Redis já estava configurado e pronto para ser usado.
- Logging? Em 9 linhas o Serilog já estava configurado para logar no nível correto e no servidor correto.
- Testes unitários? Utilizando in memory database e mocks, em poucas linhas o projeto já contava com os primeiros testes unitários e de integração, que iam desde a camada de serviços até a camada de controllers.

## Conclusão

No final, o projeto foi entregue com sucesso, e eu pude aprender muito com ele.

Aqui estão algumas conclusões que tirei do projeto:

- LeetCode pode até parecer chato e inútil, mas a verdade é que praticar algoritmos e estrutura de dados é algo que todo desenvolvedor deveria fazer, pois isso adiciona uma nova perspectiva ao nosso trabalho, e nos possibilita resolver problemas de maneira mais eficiente.
- .NET Core é uma plataforma incrível para desenvolvimento de aplicações.
- Ter as ferramentas certas à disposição e fazer boas escolhas de tecnologias é essencial para o sucesso de um projeto.

Espero que este artigo tenha sido útil para você. Se você tiver alguma dúvida ou comentário, fique à vontade para me escrever.
