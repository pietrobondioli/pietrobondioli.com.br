---
lang: "pt"
translationKey: "clnk9szis000bmg08hv0w0fj1"
containerName: "How to Organize React Components in Folders"
slug: "como-organizar-componentes-react-em-pastas"
category: "How-to's"
title: "Como organizar componentes React em pastas"
publishedAt: "2023-10-10T12:06:00Z"
lastModified: "2023-10-10T12:06:00Z"
authorName: "Pietro Bondioli"
excerpt: "Neste artigo será mostrada as vantagens de sempre criar uma pasta para cada componente React, e como organizar os arquivos dentro dessa pasta."
imageUrl: "/assets/articles/13-how-to-organize-react-components-in-folders/cover-image.jpg"
imageAlt: "Muitas estruturas de pastas de projetos de react com um cara no meio parecendo confuso."
legacyClaps: 0
---

# Como organizar componentes React em pastas

##### Escrito · 15 de Jul, 2023 / Publicado · 10 de Oct, 2023 · 4 min - Pietro Bondioli

## Introdução

Manter um projeto React organizado é fundamental para garantir a escalabilidade e manutenção do código. Neste artigo, exploraremos a vantagem de criar uma pasta para cada componente React e a melhor maneira de organizar os arquivos dentro dessas pastas.

## Por que uma pasta para cada componente?

Ao dividir cada componente em sua própria pasta, garantimos que:

1. **Organização**: Facilita a localização de arquivos relacionados a um componente específico.
2. **Separação de Responsabilidades**: Isso nos força a separar a lógica do componente, destacando funções de utilidade e consultas.
3. **Escalabilidade**: Se o componente crescer em complexidade, é fácil adicionar arquivos sem refatorar toda a estrutura.

## Estrutura de pasta recomendada

Ao criar um novo componente, a estrutura da pasta poderia se parecer com isto:

```txt
- Component
    - Component.tsx
    - index.tsx
    - utils.ts
    - data.ts
    - queries.ts
    - useLogic.ts
    - Component.spec.tsx
```

## Explicação de cada arquivo:

- **Component.tsx**: Este é o arquivo principal que contém a lógica do componente. Por exemplo:

```tsx
import React from "react";

export type ComponentProps = {
	prop1: string;
};

export const Component: React.FC<ComponentProps> = (props) => {
	const { prop1 } = props;

	return <div>Component</div>;
};
```

- **index.tsx**: Simplifica as importações de componentes em outros arquivos. Exemplo:

  ```tsx
  export { Component as default } from "./Component";
  export * from "./Component";
  ```

- **utils.ts**: Contém funções de utilidade relacionadas ao componente.

- **data.ts**: Pode conter dados estáticos ou funções de transformação de dados específicas do componente.

- **queries.ts**: Para componentes que precisam buscar dados, este arquivo pode conter todas as chamadas API necessárias.

- **useLogic.ts**: Se a lógica do componente for complexa, os hooks personalizados podem ser colocados aqui.

- **Component.spec.tsx**: Testes específicos para este componente.

## VSCode Snippets

Para acelerar o processo de criação de componentes, recomendo usar os snippets do VSCode. Eis dois snippets úteis para este propósito:

1. Para criar um componente funcional React em TypeScript:

```json
{
	"default-ts-fc": {
		"scope": "typescriptreact",
		"prefix": "dtfc",
		"body": [
			"import React from \"react\"",
			"",
			"export type ${TM_DIRECTORY/^.+\\/(.*)$/$1/}Props = {",
			"    $2",
			"}",
			"",
			"export const ${TM_DIRECTORY/^.+\\/(.*)$/$1/}: React.FC<${TM_DIRECTORY/^.+\\/(.*)$/$1/}Props> = (props) => {",
			"    const { $3 } = props",
			"",
			"    return (",
			"        <div>",
			"            ${TM_DIRECTORY/^.+\\/(.*)$/$1/}",
			"        </div>",
			"    )",
			"}"
		],
		"description": "Create a typescript react functional component"
	}
}
```

2. Para exportar um componente:

```json
{
	"export-fc": {
		"scope": "javascript,typescript,typescriptreact,javascriptreact",
		"prefix": "efc",
		"body": [
			"export { ${TM_DIRECTORY/^.+\\/(.*)$/$1/} as default } from \"./${TM_DIRECTORY/^.+\\/(.*)$/$1/}\";",
			"",
			"export * from \"./${TM_DIRECTORY/^.+\\/(.*)$/$1/}\";"
		],
		"description": "Default index.ts export for a function component"
	}
}
```

Recomendo verificar o [meu artigo sobre snippets úteis para React](/es-ES/articulos/my-vscode-snippets-for-react) para uma compreensão mais aprofundada.

## Conclusão

Organizar componentes React em pastas individuais pode parecer uma tarefa inicialmente exaustiva, mas os benefícios em termos de manutenibilidade e escalabilidade são imensos. Adotando essa abordagem e utilizando ferramentas como snippets do VSCode, a eficiência no desenvolvimento pode ser notavelmente aprimorada.

---

> _"Se você quer melhorar, contente-se em ser considerado tolo e ignorante." — Epictetus_

---
