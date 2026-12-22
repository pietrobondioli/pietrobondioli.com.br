---
lang: "pt"
translationKey: "clnnul176000il808rxs6tqx0"
containerName: "My VSCode Snippets for React"
slug: "meus-snippets-vscode-para-react"
category: "How-to's"
title: "Meus Snippets VSCode para React"
publishedAt: "2023-10-13T00:07:00Z"
lastModified: "2023-10-13T00:07:00Z"
authorName: "Pietro Bondioli"
excerpt: "Os snippets do VSCode podem acelerar significativamente o seu desenvolvimento em React. Neste artigo, compartilharei meus snippets customizados de React que têm me auxiliado a escrever código de maneira mais eficiente. Desde a criação de novos componentes até a implementação de funções mais complexas, esses snippets podem ajudá-lo a tornar o processo de desenvolvimento mais suave e com menos erros."
imageUrl: "/assets/articles/18-my-vscode-snippets-for-react/cover-image.png"
imageAlt: "Um homem com um sorriso no rosto carregando um saco de lixo cheio de snippets do VSCode, levando este saco por uma vizinhança bem alegre."
legacyClaps: 1
---

# Meus Snippets VSCode para React

##### Escrito · 18 de Jul, 2023 / Publicado · 12 de Oct, 2023 · 6 min - Pietro Bondioli

Como desenvolvedor, frequentemente me vejo usando snippets do VSCode para agilizar o processo de escrita de código repetitivo. Neste artigo, compartilharei alguns snippets customizados de React que estão sendo extremamente úteis para otimizar meu processo de desenvolvimento, desde a criação de novos componentes, até a implementação de funções mais complexas.

**NOTA:** Para um guia passo a passo de como criar seus próprios snippets do VSCode para React, consulte meu artigo: [Como Criar Seus Próprios Snippets do VSCode para React](/pt-BR/artigos/como-criar-seus-proprios-snippets-vscode-para-react)

## Componente Funcional TypeScript (alias -> dtfc)

O snippet `dtfc` é projetado para criar um componente funcional em TypeScript + as props do componente e sua respectiva tipagem.

Aqui está o snippet:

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

Basta digitar `dtfc` e ele irá gerar o código boilerplate para seu novo componente, usando o nome do diretório como o nome do componente.

Por exemplo, se você tem um diretório chamado `HelloWorld` e usa o snippet `dtfc`, ele irá gerar o seguinte componente:

```tsx
import React from "react";

export type HelloWorldProps = {
	// props go here
};

export const HelloWorld: React.FC<HelloWorldProps> = (props) => {
	const {
		/* destructure props here */
	} = props;

	return <div>HelloWorld</div>;
};
```

Isso é particularmente útil quando você está lidando com inúmeros componentes em seu projeto e quer economizar tempo digitando a estrutura básica para cada um.

## Componente Funcional TypeScript Sem Props (alias -> dtnpfc)

O snippet `dtnpfc` é uma versão simplificada do snippet `dtfc`. Ele é projetado para situações em que você precisa criar um componente funcional que não requer props.

Aqui está o snippet:

```json
{
	"default-ts-noprop-fc": {
		"scope": "typescriptreact",
		"prefix": "dtnpfc",
		"body": [
			"import React from \"react\"",
			"",
			"export const ${TM_DIRECTORY/^.+\\/(.*)$/$1/}: React.FC = () => {",
			"    return (",
			"        <div>",
			"            ${TM_DIRECTORY/^.+\\/(.*)$/$1/}",
			"        </div>",
			"    )",
			"}"
		],
		"description": "Create a typescript react functional component without props"
	}
}
```

Similar ao `dtfc`, basta digitar `dtnpfc` e ele irá gerar o código boilerplate para seu novo componente. A principal diferença é que este snippet irá gerar um componente funcional sem props.

Por exemplo, se você está em um diretório chamado `SimpleComponent` e usa o snippet `dtnpfc`, ele irá gerar o seguinte componente:

```tsx
import React from "react";

export const SimpleComponent: React.FC = () => {
	return <div>SimpleComponent</div>;
};
```

Este snippet é útil quando você está criando componentes mais simples que não precisam receber props, poupando você de escrever o mesmo código boilerplate repetidamente.

## Teste Unitário para Componente Funcional TypeScript (alias -> dtfct)

O snippet `dtfct` gera um teste para um componente funcional React TypeScript usando a framework de teste Vitest e a Testing Library.

Aqui está o snippet:

```json
{
	"default-ts-fc-test": {
		"scope": "typescriptreact",
		"prefix": "dtfct",
		"body": [
			"import React from \"react\"",
			"import { describe, expect, it } from \"vitest\"",
			"import { render, screen } from \"@testing-library/react\"",
			"",
			"import { ${TM_DIRECTORY/^.+\\/(.*)$/$1/} } from \"./${TM_DIRECTORY/^.+\\/(.*)$/$1/}\"",
			"",
			"describe(\"${TM_DIRECTORY/^.+\\/(.*)$/$1/}\", () => {",
			"    it(\"should render\", () => {",
			"        const { container } = render(<${TM_DIRECTORY/^.+\\/(.*)$/$1/} $2 />)",
			"",
			"        expect(container).toBeTruthy()",
			"    })",
			"})",
			""
		],
		"description": "Create a typescript react functional component test"
	}
}
```

Este snippet ajuda a criar rapidamente testes para seus componentes. Basta digitar `dtfct` em seu arquivo de teste, e ele gerará automaticamente um bloco `describe` com um único caso de teste que verifica se o componente renderiza com sucesso.

Por exemplo, se você está escrevendo um teste para um componente chamado `HelloWorld`, usando o snippet `dtfct` gerará o seguinte código:

```tsx
import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { HelloWorld } from "./HelloWorld";

describe("HelloWorld", () => {
	it("should render", () => {
		const { container } = render(<HelloWorld />);

		expect(container).toBeTruthy();
	});
});
```

Este snippet não apenas acelera a configuração inicial de seus arquivos de teste, mas também incentiva as melhores práticas, criando um teste básico de renderização para cada componente.

## Exportação padrão para arquivos `index.ts` (alias -> efc)

O snippet `efc` é usado em arquivos `index.ts`, que é usado para indexar e prevenir duplicações na hora de fazer imports. Isso é particularmente útil quando você tem várias exportações em um único arquivo ou diretório e deseja otimizar o processo de importação em outras partes de sua aplicação.

Aqui está o snippet:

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
		"description": "Default index.ts export for a functional component"
	}
}
```

Para usá-lo, você simplesmente tem que digitar `efc` em seu arquivo `index.ts` dentro do diretório do seu componente, e ele irá gerar o seguinte código:

```ts
export { ComponentName as default } from "./ComponentName";
export * from "./ComponentName";
```

Onde `ComponentName` é o nome do diretório em que você está trabalhando atualmente. Isso permite que você importe o componente (bem como quaisquer outras exportações do arquivo do componente) de forma mais limpa em outras partes de sua aplicação. Isso será útil principalmente se você seguir a convenção de criar um diretório para cada componente, você pode ler mais sobre isso [aqui](/pt-BR/artigos/como-organizar-componentes-react-em-pastas).

Por exemplo, ao invés de ter:

```ts
import { ComponentName } from "../ComponentName/ComponentName";
```

Você pode simplesmente escrever:

```ts
import ComponentName from "../ComponentName";
```

Isso mantém suas declarações de importação mais limpas e facilita o gerenciamento de exportações em projetos maiores.

## Zustand Store TypeScript (alias -> zts)

O snippet `zts` é uma ferramenta poderosa para usuários de gerenciamento de estado Zustand. Ele é projetado para criar um boilerplate para um store Zustand, que ajuda no gerenciamento de estados da sua aplicação de maneira simples e eficaz.

Aqui está o snippet:

```json
{
	"zustand-store-ts": {
		"scope": "typescript",
		"prefix": "zts",
		"body": [
			"import { create } from \"zustand\"",
			"import { immer } from \"zustand/middleware/immer\"",
			"",
			"type ${1:StoreName}State = {",
			"    $2",
			"}",
			"",
			"type ${1:StoreName}Actions = {",
			"    $3",
			"}",
			"",
			"type ${1:StoreName}Store = {",
			"    state: ${1:StoreName}State",
			"    actions: ${1:StoreName}Actions",
			"}",
			"",
			"const INITIAL_STATE: ${1:StoreName}State = {",
			"    $4",
			"}",
			"",
			"export const use${1:StoreName}Store = create<${1:StoreName}Store>()(",
			"    immer((set) => ({",
			"        state: INITIAL_STATE,",
			"        actions: {",
			"            $5",
			"        }",
			"    }))",
			")",
			"",
			"export const use${1:StoreName}Actions = () => use${1:StoreName}Store(s => s.actions)",
			"",
			"export const use${1:StoreName}State = () => use${1:StoreName}Store(s => s.state)",
			""
		],
		"description": "Create a zustand store"
	}
}
```

A utilização deste snippet é simples - basta digitar `zts` em um arquivo TypeScript e ele irá gerar o boilerplate para um novo store Zustand. O store terá a estrutura básica, incluindo as ações, o estado e os hooks para interagir com o estado. Ele também inclui o uso do middleware Immer para atualizações de estado fáceis.

Por exemplo, se você está criando um store `User`, ela gerará o seguinte:

```ts
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

type UserState = {
	// Your state here
};

type UserActions = {
	// Your actions here
};

type UserStore = {
	state: UserState;
	actions: UserActions;
};

const INITIAL_STATE: UserState = {
	// Initial state
};

export const useUserStore = create<UserStore>(
	immer((set) => ({
		state: INITIAL_STATE,
		actions: {
			// Actions
		},
	}))
);

export const useUserActions = () => useUserStore((s) => s.actions);

export const useUserState = () => useUserStore((s) => s.state);
```

Para mais informações sobre a estruturação de stores Zustand, consulte meu artigo sobre o tópico: [Como Estruturar Seus stores Zustand](/pt-BR/artigos/como-estruturar-seus-stores-zustand).

## Zustand Store Persistente TypeScript (alias -> ztps)

O snippet `ztps` fornece uma maneira de configurar stores Zustand persistentes, aproveitando o armazenamento local para manter o estado mesmo quando a página é atualizada ou fechada.

Aqui está o snippet:

```json
{
	"zustand-persistent-store-ts": {
		"scope": "typescript",
		"prefix": "ztps",
		"body": [
			"import { create } from \"zustand\"",
			"import { createJSONStorage, persist } from \"zustand/middleware\"",
			"import { immer } from \"zustand/middleware/immer\"",
			"",
			"const STORAGE_KEY = \"${1:StoreName}\"",
			"",
			"type ${1:StoreName}State = {",
			"    $2",
			"}",
			"",
			"type ${1:StoreName}Actions = {",
			"    $3",
			"}",
			"",
			"type ${1:StoreName}Store = {",
			"    state: ${1:StoreName}State",
			"    actions: ${1:StoreName}Actions",
			"}",
			"",
			"const INITIAL_STATE: ${1:StoreName}State = {",
			"    $4",
			"}",
			"",
			"export const use${1:StoreName}Store = create<${1:StoreName}Store>()(",
			"    persist(",
			"        immer((set) => ({",
			"            state: INITIAL_STATE,",
			"            actions: {",
			"                $5",
			"            }",
			"        })),",
			"        {",
			"            name: STORAGE_KEY,",
			"            storage: createJSONStorage(() => localStorage),",
			"            partialize: (s) => ({ state: s.state }),",
			"        }",
			"    )",
			")",
			"",
			"export const use${1:StoreName}Actions = () => use${1:StoreName}Store(s => s.actions)",
			"",
			"export const use${1:StoreName}State = () => use${1:StoreName}Store(s => s.state)",
			""
		],
		"description": "Create a persistent zustand store"
	}
}
```

Para usar este snippet, digite `ztps` em um arquivo TypeScript. Ele gerará um boilerplate para um novo store Zustand com persistência configurada (usando o localStorage).

Por exemplo, se você está criando um store `User`, ele gerará:

```ts
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

const STORAGE_KEY = "User";

type UserState = {
	// Your state here
};

type UserActions = {
	// Your actions here
};

type UserStore = {
	state: UserState;
	actions: UserActions;
};

const INITIAL_STATE: UserState = {
	// Initial state
};

export const useUserStore = create<UserStore>(
	persist(
		immer((set) => ({
			state: INITIAL_STATE,
			actions: {
				// Actions
			},
		})),
		{
			name: STORAGE_KEY,
			storage: createJSONStorage(() => localStorage),
			partialize: (s) => ({ state: s.state }),
		}
	)
);

export const useUserActions = () => useUserStore((s) => s.actions);

export const useUserState = () => useUserStore((s) => s.state);
```

Com essa configuração, o estado do store `User` persistirá através de atualizações e fechamentos de página. Isso é particularmente útil ao lidar com coisas como sessões de usuário ou outros dados importantes que não devem ser perdidos ao atualizar a página.

## Classe Auxiliar TypeScript (alias -> dtshc)

O snippet `dtshc` é projetado para criar classes auxiliares TypeScript de maneira eficiente. Essas classes auxiliares podem ser usadas para encapsular funções utilitárias e operações comuns dentro de sua aplicação.

Aqui está o snippet:

```json
{
	"default-ts-helper-class": {
		"scope": "typescript",
		"prefix": "dtshc",
		"body": [
			"export class ${1:Name}Helper {",
			"    $2",
			"}",
			"",
			"export const ${3}Helper = new ${1:Name}Helper()"
		],
		"description": "Create a TypeScript helper class"
	}
}
```

Para usar este snippet, você simplesmente digita `dtshc` em um arquivo TypeScript. Após invocar o snippet, você só precisa fornecer o nome da sua classe auxiliar e as funções que ela deve conter.

Por exemplo, se temos uma classe auxiliar chamada `Date`, ela pode parecer algo assim:

```ts
export class DateHelper {
	formatDate(date: Date): string {
		// Your implementation here
	}

	parseDate(dateString: string): Date {
		// Your implementation here
	}
}

export const dateHelper = new DateHelper();
```

Neste exemplo, a classe `DateHelper` contém dois métodos: `formatDate` e `parseDate`. Ao exportar uma instância desta classe (`dateHelper`), podemos importar e usar facilmente esses métodos utilitários em toda a nossa aplicação.

## Conclusão

Os snippets do VSCode oferecem uma maneira fácil e eficiente de acelerar seu processo de desenvolvimento React. Eles podem reduzir significativamente o código boilerplate e aumentar sua produtividade.

A beleza dos snippets customizados é que eles podem ser adaptados às suas necessidades específicas e ao seu estilo de codificação. Sinta-se à vontade para personalizar e adicionar seus snippets conforme achar adequado. E lembre-se, o objetivo é tornar seu processo de desenvolvimento mais suave e menos propenso a erros.

Se você deseja se aprofundar na criação de seus próprios snippets do VSCode para React, não deixe de conferir meu artigo: [Como Criar Seus Próprios Snippets do VSCode para React](/pt-BR/artigos/como-criar-seus-proprios-snippets-vscode-para-react).

---

> _"Não poderia haver justiça, a menos que houvesse também injustiça; nenhum coragem, a menos que houvesse covardia; nenhuma verdade, a menos que houvesse falsidade." — Chrysippus_

---
