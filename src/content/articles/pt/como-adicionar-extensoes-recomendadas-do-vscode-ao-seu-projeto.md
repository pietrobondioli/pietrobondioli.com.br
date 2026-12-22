---
lang: "pt"
translationKey: "clnep9hla0006mr08wm0kqs9d"
containerName: "How to Add Your Recommended VSCode Extensions to Your Project"
slug: "como-adicionar-extensoes-recomendadas-do-vscode-ao-seu-projeto"
category: "How-to's"
title: "Como adicionar suas extensões recomendadas do VSCode ao seu projeto"
publishedAt: "2023-10-06T14:31:00Z"
lastModified: "2023-10-06T14:31:00Z"
authorName: "Pietro Bondioli"
excerpt: "Quando estamos trabalhando em um projeto, é comum que tenhamos extensões configuradas em nosso projeto que são essenciais para o desenvolvimento. Neste artigo, vou mostrar como adicionar suas extensões recomendadas do VSCode ao seu projeto, para que todos os desenvolvedores que trabalharem nele possam instalar as extensões recomendadas com apenas um clique."
imageUrl: "/assets/articles/9-how-to-add-recommended-vscode-extensions-to-your-project/cover-image.jpg"
imageAlt: "Jake, de Hora de Aventura, em uma floresta mágica olhando deslumbrado para uma caixa de extensões do VSCode."
legacyClaps: 0
---

# Como adicionar suas extensões recomendadas do VSCode ao seu projeto

##### Escrito · 13 de Jul, 2023 / Publicado · 06 de Out, 2023 · 4 min - Pietro Bondioli

Quando você está trabalhando em um projeto, especialmente em um ambiente de equipe, é essencial que todos estejam na mesma página quando se trata de ferramentas e extensões. Isso não apenas melhora a eficiência e a produtividade, mas também cria um ambiente de trabalho mais consistente e fácil de gerenciar.

No Visual Studio Code (VSCode), uma das ferramentas mais populares entre os desenvolvedores atualmente, é a possibilidade de adicionar extensões recomendadas ao seu projeto. Esta é uma excelente maneira de garantir que todos os desenvolvedores envolvidos no projeto tenham acesso às mesmas ferramentas e funcionalidades independentemente de sua experiência ou familiaridade com a base de código. Isso é especialmente útil para desenvolvedores menos experientes que podem não estar familiarizados com todas as extensões úteis disponíveis no VSCode.

Neste artigo, vou mostrar como adicionar suas extensões recomendadas do VSCode ao seu projeto.

## Criação do Arquivo de Extensões Recomendadas

O primeiro passo para adicionar extensões recomendadas ao seu projeto é criar um arquivo `.vscode/extensions.json` na raiz do seu projeto.

Se a pasta `.vscode` ainda não existir, você terá que criá-la primeiro. Dentro desta pasta, crie um arquivo chamado `extensions.json`. Este arquivo será usado para listar todas as extensões que você recomenda para o seu projeto.

## Adicionando Extensões ao Arquivo

Depois de criar o arquivo `extensions.json`, você pode começar a adicionar suas extensões recomendadas. Aqui está um exemplo de como isso pode ser feito:

```json
{
	"recommendations": [
		"esbenp.prettier-vscode",
		"dbaeumer.vscode-eslint",
		"coenraads.bracket-pair-colorizer",
		"naumovs.color-highlight",
		"pkief.material-icon-theme"
	]
}
```

Neste exemplo, estamos recomendando as seguintes extensões:

- Prettier - Code formatter (`esbenp.prettier-vscode`)
- ESLint (`dbaeumer.vscode-eslint`)
- Bracket Pair Colorizer (`coenraads.bracket-pair-colorizer`)
- Color Highlight (`naumovs.color-highlight`)
- Material Icon Theme (`pkief.material-icon-theme`)

Você pode encontrar o identificador de extensão (por exemplo, `esbenp.prettier-vscode`) na página de detalhes da extensão na Visual Studio Code Marketplace.

## Compartilhando as Extensões Recomendadas com Sua Equipe

Depois de criar o arquivo `extensions.json` e adicionar suas extensões recomendadas, você precisa compartilhá-lo com sua equipe. O jeito mais fácil de fazer isso é incluir o arquivo `.vscode/extensions.json` no seu sistema de controle de versão (como Git, por exemplo).

Quando outros desenvolvedores clonarem o repositório e abrirem o projeto no VSCode, eles verão uma notificação sugerindo que instalem as extensões recomendadas. Isso facilita a configuração de um ambiente de desenvolvimento consistente e produtivo para todos na equipe.

## Conclusão

Adicionar extensões recomendadas ao seu projeto VSCode é uma maneira eficaz de manter um ambiente de desenvolvimento consistente entre os membros da sua equipe. Isso não apenas aumenta a eficiência, mas também é muito útil para desenvolvedores menos experientes que podem não estar familiarizados com todas as extensões disponíveis no VSCode. Veja também o meu artigo sobre [minhas extensões recomendadas para projetos React no VSCode](/pt-BR/my-recommended-vscode-extensions-for-react-projects).

---

> _"Um homem bom cumprirá seu dever sem transtornos ou medos, e cumprirá o dever de um homem bom, de modo a não fazer nada que seja indigno." — Seneca_

---
