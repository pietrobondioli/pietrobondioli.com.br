---
lang: "en"
translationKey: "clnaymwa90002kt08aigkgbdb"
containerName: "How to Clear All Zustand Stores at Once"
slug: "how-to-clear-all-zustand-stores-at-once"
category: "How-to's"
title: "How to Clear All Zustand Stores at Once"
publishedAt: "2023-10-04T15:44:00Z"
lastModified: "2023-10-04T15:45:00Z"
authorName: "Pietro Bondioli"
excerpt: "In this article, I will show you how to organize and create stores in Zustand, in a way that makes it easy to clear all the stores at once, or if necessary, clear a specific list of stores."
imageUrl: "/assets/articles/4-how-to-clear-all-zustand-stores-at-once/cover-image.jpg"
imageAlt: "A bear in the woods, with a bazooka in its hands, targeting a zustand store."
legacyClaps: 0
---

# How to Clear All Zustand Stores at Once

#### Written - Jul 10, 2023 · Published - Oct 04, 2023 · 4 min - Pietro Bondioli

## Introduction

Zustand is a flexible state management library for React applications, allowing developers to build efficient, clear, and organized code. One question that often arises when dealing with Zustand stores is how to clear them all at once. This article will discuss an approach to categorizing and organizing stores in a way that makes it easy to clear all the stores at once, or if necessary, clear a specific list of stores. We'll illustrate how this can be done using `createClearable` and `resetStores` functions.

## Understanding the Functions

The `createClearable` function is responsible for creating Zustand stores that are clearable. It takes a list of categories as an argument. Each category points to a list of reset functions, which are used to clear the stores attached to that category.

The `resetStores` function clears the stores for a given list of categories. It does this by iterating over the categories, fetching the reset functions from the map, and invoking them.

You can find these functions below:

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

## Customizing the Category Type

The `Category` type defined above as `"all" | "theme" | "auth"` is customizable according to the needs of the application. For instance, you might want to include other categories depending on the different sections of your state. The flexibility allows you to segment your Zustand stores as per your needs and clear them selectively.

## Example: Theme Store and Auth Store

The primary functionality of our approach hinges on the categorization of Zustand stores. For this reason, we'll delve into a more comprehensive example to illustrate how you can create, categorize, and clear different stores - in this case, a theme store and an authentication store.

### Theme Store

The theme store will handle the application's visual theme, offering a choice between 'light' and 'dark' modes. Note that we've designated this store to the 'all' and 'theme' categories using the `createClearable` function. This setup means we can clear this store either individually, by targeting the 'theme' category, or in large scale, by targeting 'all' categories. Here's the code for the theme store:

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

### Authentication Store

The authentication store, on the other hand, will manage the user's authentication status. It's designated to the 'all' and 'auth' categories. This way, it can be cleared separately when user logs out ('auth') or collectively when we need to reset all stores ('all'). Here's how the authentication store could look like:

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

As you can see, both stores follow a similar pattern: they define their own state, actions, and initial state. The `createClearable` function is then used to create each store and assign the respective categories.

The `resetStores` function can be used to reset each store independently, as follows:

```ts
// Resets the theme store only
resetStores(["theme"]);

// Resets the auth store only
resetStores(["auth"]);
```

Or, if you wish to reset all the stores at once, you can call:

```ts
// Resets both the theme and auth stores
resetStores(["all"]);
```

With this categorization and grouping in place, you have the flexibility to clear stores selectively or altogether in an organized and efficient manner.

## Conclusion

Clearing Zustand stores is a common requirement in applications for operations like logout or resetting to default states. This article proposed an efficient and flexible method to achieve this by categorizing stores and then using the `createClearable` and `resetStores` functions.

Remember, our function to create a clearable store builds upon what is already documented in the [Zustand documentation](https://docs.pmnd.rs/zustand/guides/how-to-reset-state). The additional feature proposed here allows registering/clearing stores based on categories, providing another level of organization and control over your application's state.

---

> _"It never ceases to amaze me: we all love ourselves more than other people, but care more about their opinion than our own. — Marcus Aurelius_

---
