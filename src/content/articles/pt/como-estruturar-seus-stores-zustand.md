---
lang: "pt"
translationKey: "clneoeosm0000l208dekepsq7"
containerName: "How to Structure Your Zustand Stores"
slug: "como-estruturar-seus-stores-zustand"
category: "How-to's"
title: "Como Estruturar Seus stores Zustand"
publishedAt: "2023-10-06T14:15:00Z"
lastModified: "2023-10-06T14:15:00Z"
authorName: "Pietro Bondioli"
excerpt: "Os stores Zustand são uma ótima maneira de gerenciar o estado do seu aplicativo React, mas se você não for cuidadoso, eles podem se tornar uma bagunça. Neste artigo, mostrarei como estruturar seus stores de maneira a torná-los mais fáceis de gerenciar. Padronizando a estrutura dos seus stores, várias tarefas se tornam mais fáceis, como criar snippets para criar novos stores, criar funcionalidades para limpar stores, e muito mais."
imageUrl: "/assets/articles/8-how-to-structure-your-zustand-stores/cover-image.jpg"
imageAlt: "O urso do zustand vestindo um terno."
legacyClaps: 0
---

# Como Estruturar Seus stores Zustand

##### Escrito · 12 de Jul, 2023 / Publicado · 06 de Out, 2023 · 4 min - Pietro Bondioli

Ao lidar com o estado de um aplicativo React, os stores Zustand oferecem uma solução poderosa e flexível. Mas a flexibilidade do Zustand também pode ser uma faca de dois gumes. Se não forem manuseados cuidadosamente, os stores Zustand podem rapidamente se tornar desorganizados e difíceis de manter. Neste artigo, fornecerei um guia para estruturar seus stores Zustand, aumentando a legibilidade, manutenibilidade e a eficiência geral.

## Introdução ao Zustand

Zustand, uma solução minimalista de gerenciamento de estado para React, permite que os desenvolvedores foquem na lógica da aplicação em vez das complexidades de organizar os componentes para compartilhar estado por meio de props. Sua API direta simplifica o gerenciamento de estado, possibilitando uma estrutura mais intuitiva para stores em qualquer projeto.

O seguinte exemplo demonstra como você pode criar um store Zustand:

```ts
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { Theme } from "@/shared/config/theme-config";
import { withStorageDOMEvents } from "@/shared/state/middlewares/storage-rehydrate";

const STORAGE_KEY = "theme-storage";

type ThemeState = {
	theme: Theme;
};

const INITIAL_STATE: ThemeState = {
	theme: "light",
};

type ThemeActions = {
	SET_THEME: (theme: Theme) => void;
};

type ThemeStore = {
	state: ThemeState;
	actions: ThemeActions;
};

export const useThemeStore = create<ThemeStore>()(
	persist(
		immer((set) => ({
			state: INITIAL_STATE,
			actions: {
				SET_THEME: (theme) =>
					set((s) => {
						s.state.theme = theme;
					}),
			},
		})),
		{
			name: STORAGE_KEY,
			storage: createJSONStorage(() => localStorage),
			partialize: (s) => ({ state: s.state }),
		}
	)
);

withStorageDOMEvents(useThemeStore);

export const useThemeActions = () => useThemeStore((s) => s.actions);
export const useThemeState = () => useThemeStore((s) => s.state);
export const useTheme = () => useThemeStore((s) => s.state.theme);
```

Se a função `withStorageDOMEvents` chamou sua atenção e você está curioso sobre ela, você pode aprender mais em meu artigo sobre o assunto: [Como Manter o Zustand Sincronizado com o localStorage](/pt-BR/artigos/como-manter-o-zustand-sincronizado-com-o-store).

## Organizando e Tipando os stores Zustand

No exemplo acima, o store Zustand está claramente dividido em partes claras: O `ThemeState`, `ThemeActions`, e `ThemeStore`. O `ThemeState` mantém o tema atual, `ThemeActions` especifica ações que modificam o estado, e `ThemeStore` junta o estado e as ações.

Esta estrutura ajuda a manter a separação de preocupações entre o estado atual e as ações que o modificam. Esta clareza torna seus stores Zustand mais fáceis de entender e manter. Além disso, ter um padrão consistente para estruturar seus stores Zustand fornece um benefício adicional de simplificar a criação de novos stores.

Com o uso de snippets, o código boilerplate pode ser gerado rapidamente, fornecendo um ponto de partida consistente para cada novo store. Vamos dar uma olhada nos seguintes dois exemplos de snippets que correspondem à estrutura apresentada em nosso exemplo:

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
	},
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

Cada snippet segue a mesma estrutura de store, e oferece uma maneira rápida de começar a criar um store Zustand com apenas alguns toques no teclado. O primeiro snippet, `zustand-store-ts`, é usado para criar um store Zustand geral, enquanto o segundo snippet, `zustand-persistent-store-ts`, é usado para criar um store Zustand persistente. Note que eu escolhi configurar o immer por padrão em ambos os snippets (já que para mim é indispensável ao usar o Zustand), mas você pode facilmente removê-lo se não quiser usá-lo. Esses snippets podem ser personalizados conforme necessário e adicionados diretamente no seu IDE.

Se você é novo na criação e uso de snippets, consulte meus artigos sobre o assunto: [Como Criar Seus Próprios Snippets de VSCode para React](/pt-BR/articles/como-criar-seus-proprios-snippets-de-vscode-para-react) e [Meus Snippets de VSCode para React](/pt-BR/articles/meus-snippets-de-vscode-para-react).

## Conclusão

Organizar seus stores Zustand pode parecer um esforço adicional inicial. No entanto, à medida que o seu aplicativo cresce em complexidade, este investimento inicial de tempo vai render dividendos. Mantendo seu estado e ações claramente separados, você aumentará a legibilidade e manutenibilidade da sua base de código, o que por sua vez aumentará sua produtividade. Além disso, ao adotar um padrão padrão para stores Zustand, você abre a porta para mecanismos economizadores de tempo como snippets de código boilerplate. Portanto, invista tempo na organização dos seus stores Zustand agora, e colha os benefícios depois.

---

> _"Não posso escapar da morte, mas pelo menos posso escapar do medo dela." — Marcus Aurelius_

---
