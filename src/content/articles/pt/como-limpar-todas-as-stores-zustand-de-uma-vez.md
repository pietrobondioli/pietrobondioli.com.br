---
lang: "pt"
translationKey: "clnaymwa90002kt08aigkgbdb"
containerName: "How to Clear All Zustand Stores at Once"
slug: "como-limpar-todas-as-stores-zustand-de-uma-vez"
category: "How-to's"
title: "Como Limpar Todas as Stores do Zustand de Uma Vez"
publishedAt: "2023-10-04T15:48:00Z"
lastModified: "2023-10-04T15:48:00Z"
authorName: "Pietro Bondioli"
excerpt: "Neste artigo, vou mostrar como organizar e criar stores no Zustand, de maneira que seja fácil limpar todas as stores de uma só vez, ou, se necessário, limpar uma lista específica de stores."
imageUrl: "/assets/articles/4-how-to-clear-all-zustand-stores-at-once/cover-image.jpg"
imageAlt: "Um urso na floresta, com uma bazooka nas mãos, mirando em um zustand store."
legacyClaps: 0
---

# Como Limpar Todas as Stores do Zustand de Uma Vez

##### Escrito - 10 de Jul, 2023 · Publicado - 04 de Out, 2023 · 4 min - Pietro Bondioli

## Introdução

Zustand é uma biblioteca de gerenciamento de estado flexível para aplicações React, que permite aos desenvolvedores construir um código eficiente, claro e organizado. Uma pergunta que surge frequentemente ao lidar com stores do Zustand é como limpar todas de uma vez. Este artigo discutirá uma abordagem para categorizar e organizar stores de maneira que seja fácil limpar todas de uma vez, ou se necessário, limpar uma lista específica de stores. Ilustraremos como isso pode ser feito usando as funções `createClearable` e `resetStores`.

## Entendendo as Funções

A função `createClearable` é responsável por criar stores do Zustand que podem ser limpas. Ela recebe uma lista de categorias como argumento. Cada categoria aponta para uma lista de funções de reset, que são usadas para limpar as stores atreladas àquela categoria.

A função `resetStores` limpa as stores para uma lista dada de categorias. Ela faz isso iterando sobre as categorias, buscando as funções de reset do map, e as invocando.

Você pode encontrar essas funções abaixo:

```ts
import { create as _create, StateCreator } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

type Category = "all" | "theme" | "auth";

const storeResetFns = new Map<Category, Set<() => void>>();

const createClearable = (categories: Category[]) =>
	(<T>(f: StateCreator<T> | undefined) => {
		if (f === undefined) return createClearable;
		const store = _create(f);
		const initialState = store.getState();
		for (const category of categories) {
			const list = storeResetFns.get(category) ?? new Set();
			list.add(() => {
				store.setState(initialState, true);
			});
			storeResetFns.set(category, list);
		}

		return store;
	}) as typeof _create;

const resetStores = (categories: Category[]) => {
	for (const category of categories) {
		const list = storeResetFns.get(category);
		if (list !== undefined) {
			for (const fn of list) {
				fn();
			}
		}
	}
};
```

## Personalizando o Tipo de Categoria

O tipo `Category` definido acima como `"all" | "theme" | "auth"` é personalizável de acordo com as necessidades da aplicação. Por exemplo, você pode querer incluir outras categorias dependendo das diferentes categorias de estados que existem em sua aplicação. A flexibilidade permite segmentar suas stores do Zustand conforme suas necessidades e limpá-las seletivamente.

## Exemplo: Store de Tema e Store de Autenticação

A funcionalidade principal da nossa abordagem depende da categorização das stores do Zustand. Por isso, vamos nos aprofundar em um exemplo mais abrangente para ilustrar como você pode criar, categorizar e limpar diferentes stores - neste caso, uma store de tema e uma store de autenticação.

### Store de Tema

A store de tema lidará com o tema visual da aplicação, oferecendo uma escolha entre os modos 'light' e 'dark'. Note que designamos esta store para as categorias 'all' e 'theme' usando a função `createClearable`. Esta configuração significa que podemos limpar esta store individualmente, visando a categoria 'theme', ou em massa, visando todas as categorias. Eis o código para a store de tema:

```ts
const STORAGE_KEY_THEME = "theme-storage";

type Theme = "light" | "dark";

type ThemeState = {
	theme: Theme;
};

type ThemeActions = {
	SET_THEME: (theme: Theme) => void;
};

type ThemeStore = {
	state: ThemeState;
	actions: ThemeActions;
};

const INITIAL_STATE_THEME: ThemeState = {
	theme: "light",
};

export const useThemeStore = createClearable(["all", "theme"])<ThemeStore>()(
	persist(
		immer((set) => ({
			state: INITIAL_STATE_THEME,
			actions: {
				SET_THEME: (theme) =>
					set((s) => {
						s.state.theme = theme;
					}),
			},
		})),
		{
			name: STORAGE_KEY_THEME,
			storage: createJSONStorage(() => localStorage),
			partialize: (s) => ({ state: s.state }),
		}
	)
);
```

### Store de Autenticação

A store de autenticação, por outro lado, gerenciará o status de autenticação do usuário. Ela é designada para as categorias 'all' e 'auth'. Desta forma, ela pode ser limpa separadamente quando o usuário deslogar ('auth') ou coletivamente quando precisamos resetar todas as stores ('all'). Veja como poderia ser a store de autenticação:

```ts
const STORAGE_KEY_AUTH = "auth-storage";

type User = {
	username: string;
	token: string;
};

type AuthState = {
	user: User | null;
};

type AuthActions = {
	LOGIN: (user: User) => void;
	LOGOUT: () => void;
};

type AuthStore = {
	state: AuthState;
	actions: AuthActions;
};

const INITIAL_STATE_AUTH: AuthState = {
	user: null,
};

export const useAuthStore = createClearable(["all", "auth"])<AuthStore>()(
	persist(
		immer((set) => ({
			state: INITIAL_STATE_AUTH,
			actions: {
				LOGIN: (user) =>
					set((s) => {
						s.state.user = user;
					}),
				LOGOUT: () =>
					set((s) => {
						s.state.user = null;
					}),
			},
		})),
		{
			name: STORAGE_KEY_AUTH,
			storage: createJSONStorage(() => localStorage),
			partialize: (s) => ({ state: s.state }),
		}
	)
);
```

Como você pode ver, ambas as stores seguem um padrão similar: elas definem seu próprio estado, ações e estado inicial. A função `createClearable` é então usada para criar cada store e atribuir as respectivas categorias.

A função `resetStores` pode ser usada para resetar cada store independentemente, da seguinte forma:

```ts
// Reseta somente o theme store
resetStores(["theme"]);

// Reseta somente o auth store
resetStores(["auth"]);
```

Ou, se você deseja resetar todas as stores de uma só vez, você pode chamar:

```ts
// Resets os dois stores
resetStores(["all"]);
```

Com essa categorização e agrupamento em vigor, você tem a flexibilidade de limpar stores seletivamente ou todas juntas de uma maneira organizada e eficiente.

## Conclusão

Limpar stores do Zustand é uma exigência comum em aplicações para operações como logout ou resetar para estados padrão. Este artigo propôs um método eficiente e flexível para alcançar isso, categorizando stores e então usando as funções `createClearable` e `resetStores`.

Lembre-se, nossa função para criar uma store limpa se baseia no que já está documentado na [documentação do Zustand](https://docs.pmnd.rs/zustand/guides/how-to-reset-state). O recurso adicional proposto aqui permite registrar/limpar stores baseadas em categorias, fornecendo outro nível de organização e controle sobre o estado da sua aplicação.

---

> _"Jamais deixa de me surpreender: todos nós nos amamos mais do que a outras pessoas, mas nos importamos mais com a opinião delas do que a nossa própria." — Marcus Aurelius_

---
