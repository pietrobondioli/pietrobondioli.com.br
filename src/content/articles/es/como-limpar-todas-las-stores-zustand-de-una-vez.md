---
lang: "es"
translationKey: "clnaymwa90002kt08aigkgbdb"
containerName: "How to Clear All Zustand Stores at Once"
slug: "como-limpar-todas-las-stores-zustand-de-una-vez"
category: "How-to's"
title: "Cómo Limpiar Todas las Stores de Zustand de Una Vez"
publishedAt: "2023-10-04T15:45:00Z"
lastModified: "2023-10-04T15:46:00Z"
authorName: "Pietro Bondioli"
excerpt: "En este artículo, mostraré cómo organizar y crear stores en Zustand, de manera que sea fácil limpiar todas las stores de una vez, o, si es necesario, limpiar una lista específica de stores."
imageUrl: "/assets/articles/4-how-to-clear-all-zustand-stores-at-once/cover-image.jpg"
imageAlt: "Un oso en el bosque, con una bazooka en sus manos, apuntando a un zustand store."
legacyClaps: 0
---

# Cómo Limpiar Todas las Stores de Zustand de Una Vez

##### Escrito - 10 de Jul, 2023 · Publicado - 04 de Oct, 2023 · 4 min - Pietro Bondioli

## Introducción

Zustand es una biblioteca de gestión de estado flexible para aplicaciones React, que permite a los desarrolladores construir un código eficiente, claro y organizado. Una pregunta que surge frecuentemente al tratar con stores de Zustand es cómo limpiar todas a la vez. Este artículo discutirá un enfoque para categorizar y organizar stores de manera que sea fácil limpiar todas a la vez, o si es necesario, limpiar una lista específica de stores. Ilustraremos cómo se puede hacer esto usando las funciones `createClearable` y `resetStores`.

## Entendiendo las Funciones

La función createClearable es responsable de crear stores de Zustand que se pueden limpiar. Toma una lista de categorías como argumento. Cada categoría apunta a una lista de funciones de reset, que se utilizan para limpiar las stores asociadas a esa categoría.

La función resetStores limpia las stores para una lista dada de categorías. Lo hace iterando sobre las categorías, recuperando las funciones de reset del mapa, e invocándolas.

Puedes encontrar estas funciones a continuación:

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

## Personalizando el Tipo de Categoría

El tipo `Category` definido arriba como `"all" | "theme" | "auth"` es personalizable de acuerdo con las necesidades de la aplicación. Por ejemplo, puedes querer incluir otras categorías dependiendo de las diferentes categorías de estados que existen en tu aplicación. La flexibilidad te permite segmentar tus stores de Zustand según tus necesidades y limpiarlas selectivamente.

## Ejemplo: Store de Tema y Store de Autenticación

La funcionalidad principal de nuestro enfoque depende de la categorización de las stores de Zustand. Por lo tanto, vamos a profundizar en un ejemplo más completo para ilustrar cómo puedes crear, categorizar y limpiar diferentes stores - en este caso, una store de tema y una store de autenticación.

### Store de Tema

La store de tema se encargará del tema visual de la aplicación, ofreciendo una elección entre los modos 'light' y 'dark'. Observa que hemos designado esta store a las categorías 'all' y 'theme' utilizando la función createClearable. Esta configuración significa que podemos limpiar esta store individualmente, apuntando a la categoría 'theme', o en conjunto, apuntando a todas las categorías. Aquí está el código para la store de tema:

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

### Store de Autenticación

La store de autenticación, por otro lado, gestionará el estado de autenticación del usuario. Está designada para las categorías 'all' y 'auth'. De esta forma, puede ser limpiada por separado cuando el usuario se deslogue ('auth') o colectivamente cuando necesitamos resetear todas las stores ('all'). Aquí está cómo podría ser la store de autenticación:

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

Como puedes ver, ambas stores siguen un patrón similar: definen su propio estado, acciones y estado inicial. La función `createClearable` se utiliza entonces para crear cada store y asignar las respectivas categorías.

La función `resetStores` puede ser utilizada para resetear cada store independientemente, de la siguiente manera:

```ts
// Restablece solo el theme store
resetStores(["theme"]);

// Restablece solo el auth store
resetStores(["auth"]);
```

O, si quieres resetear todas las stores de una vez, puedes llamar:

```ts
// Restablece ambas stores
resetStores(["all"]);
```

Con esta categorización y agrupamiento en marcha, tienes la flexibilidad de limpiar stores selectivamente o todas juntas de una manera organizada y eficiente.

## Conclusión

Limpiar stores de Zustand es una exigencia común en aplicaciones para operaciones como logout o resetear a estados por defecto. Este artículo propuso un método eficiente y flexible para lograr esto, categorizando stores y luego usando las funciones `createClearable` y `resetStores`.

Recuerda, nuestra función para crear una store limpia se basa en lo que ya está documentado en la [documentación de Zustand](https://docs.pmnd.rs/zustand/guides/how-to-reset-state). La característica adicional propuesta aquí permite registrar/limpiar stores basadas en categorías, proporcionando otro nivel de organización y control sobre el estado de tu aplicación.

---

> _"Nunca deja de asombrarme: todos nos amamos más que a otras personas, pero nos importa más su opinión que la nuestra." — Marcus Aurelius_

---
