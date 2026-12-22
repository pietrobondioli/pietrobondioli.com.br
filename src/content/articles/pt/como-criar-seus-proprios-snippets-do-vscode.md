---
lang: "pt"
translationKey: "clnazcto40006mg08v3nkbf70"
containerName: "How to Create Your Own VSCode Snippets"
slug: "como-criar-seus-proprios-snippets-do-vscode"
category: "How-to's"
title: "Como criar seus próprios snippets do VSCode"
publishedAt: "2023-10-04T07:00:00Z"
lastModified: "2023-10-04T07:00:00Z"
authorName: "Pietro Bondioli"
excerpt: "Neste artigo, você irá aprender o básico sobre como criar seus próprios snippets do VSCode."
imageUrl: "/assets/articles/5-how-to-create-your-own-vscode-snippets/cover-image.jpg"
imageAlt: "O macaco de O Rei Leão segurando uma caixa com extensões do VSCode saindo dela."
legacyClaps: 0
---

# Como criar seus próprios snippets do VSCode

##### Escrito - 10 de Jul, 2023 · Publicado - 04 de Out, 2023 · 4 min - Pietro Bondioli

Snippets do Visual Studio Code (VSCode) são pequenas porções de código que podem ser reutilizadas em seus projetos, acelerando o fluxo de trabalho e aumentando a produtividade. Este artigo lhe guiará sobre como criar seus próprios snippets, permitindo que você personalize seu ambiente de desenvolvimento.

## Introdução aos snippets

Os snippets são uma maneira de economizar tempo ao programar algo, eles permitem que desenvolvedores reutilizem partes predefinidas de código em vez de digitá-las repetidamente. Ao criar seus próprios snippets, você pode adaptar o VSCode para se adequar melhor ao seu estilo/rotina de desenvolvimento.

## Como adicionar snippets específicos para um projeto

Para adicionar um snippet específico para um projeto, você precisará criar um arquivo `.vscode/snippets.json` na raiz do seu projeto. Aqui está um exemplo de como o arquivo pode parecer:

```json
{
	"Log to console": {
		"scope": "javascript,typescript",
		"prefix": "log",
		"body": ["console.log($1);"],
		"description": "Log output to console"
	}
}
```

No exemplo acima, sempre que você digitar "log" e pressionar `TAB` no seu código JavaScript ou TypeScript, o VSCode automaticamente preencherá `console.log();` por você.

## Como adicionar snippets para o usuário

Para adicionar snippets que estarão disponíveis em todos os seus projetos, você precisará usar a paleta de comandos do VSCode.

1. Abra a paleta de comandos com `Ctrl+Shift+P` (Linux, Windows), `Cmd+Shift+P` (Mac) ou `F1`.
2. Digite "User Snippets" e selecione a opção.
3. Escolha o idioma para o qual você deseja adicionar o snippet ou crie um novo arquivo de snippet global.
4. Adicione seu snippet ao arquivo `.json` aberto, da mesma maneira que você faria para um snippet específico do projeto.

## Propriedades de um snippet

Cada snippet contém várias propriedades que definem seu comportamento:

- **scope**: Define os idiomas nos quais o snippet pode ser usado.
- **prefix**: Define o gatilho de texto para o snippet.
- **body**: Define o conteúdo do snippet.
- **description**: Define a descrição do snippet.

Os identificadores de idioma (para a propriedade `scope`) podem ser encontrados em [code.visualstudio.com/docs/languages/identifiers](https://code.visualstudio.com/docs/languages/identifiers).

## Variáveis úteis

Além disso, existem várias variáveis úteis que você pode usar ao criar snippets, como:

- **CLIPBOARD**: Acessa o conteúdo atual da área de transferência.
- **TM_FILENAME_BASE**: Retorna o nome do arquivo atual sem a extensão.
- **TM_SELECTED_TEXT**: Retorna o texto atualmente selecionado.
- **TM_DIRECTORY**: Retorna o caminho do diretório atual.

Além das citadas, existem muitas outras variáveis disponíveis. Você pode encontrar uma lista completa em [code.visualstudio.com/docs/editor/userdefinedsnippets#\_variables](https://code.visualstudio.com/docs/editor/userdefinedsnippets#_variables).

## Conclusão

Este artigo forneceu uma introdução básica à criação de snippets no VSCode. Para usos mais complexos, consulte a documentação oficial do VSCode em [code.visualstudio.com/docs/editor/userdefinedsnippets](https://code.visualstudio.com/docs/editor/userdefinedsnippets).

---

> _"Seja tolerante com os outros e rigoroso consigo mesmo." — Marcus Aurelius_

---
