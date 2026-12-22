---
lang: "en"
translationKey: "clnk9onut0006mg08doeq5mgr"
containerName: "How to Keep Zustand Synchronized with localStorage"
slug: "how-to-keep-zustand-sync-with-storage"
category: "How-to's"
title: "How to Keep Zustand Synchronized with localStorage"
publishedAt: "2023-10-10T11:57:00Z"
lastModified: "2023-10-10T11:57:00Z"
authorName: "Pietro Bondioli"
excerpt: "If you have ever used Zustand with the persistence functionality, and needed to share states between tabs, you have probably encountered the problem that Zustand does not keep the states synchronized between tabs. In this article, I will show how to keep your store synchronized with localStorage."
imageUrl: "/assets/articles/11-how-to-keep-zustand-sync-with-storage/cover-image.jpg"
imageAlt: "The zustand bear looking into a mirror"
legacyClaps: 3
---

# How to Keep Zustand Synchronized with localStorage

#### Written · Jul 14, 2023 / Published · Oct 10, 2023 · 4 min - Pietro Bondioli

## Introduction

Developing a robust and efficient state management system is one of the most challenging aspects of modern web application development. Zustand, a small, easy-to-use, and fast state management solution, is becoming an increasingly popular choice for developers. However, a common issue when using Zustand with the persistence functionality arises when there's a need to share states between tabs. This article aims to guide you on how to keep Zustand synchronized with localStorage, a critical requirement for maintaining consistent user experiences across different tabs.

## Zustand and Persistence

Before diving into the synchronization issue, let's have a quick recap on Zustand and persistence. Zustand allows us to manage the global state of our application with a minimalist API, making it very straightforward and easy to use. The persistence functionality of Zustand comes into play when we need our state to be saved and loaded across different sessions, which is handled via the localStorage.

However, Zustand does not natively keep the states synchronized between different tabs, which might result in inconsistent user experiences. To overcome this, we can use the Storage Event of the Web API, which is fired whenever a change is made to the Storage object (localStorage in this case).

## Synchronizing Zustand with localStorage

Let's consider the following hook that creates an event listener for storage events:

```ts
import { Mutate, StoreApi } from "zustand";

export type StoreWithPersist<T> = Mutate<
	StoreApi<T>,
	[["zustand/persist", unknown]]
>;

export const withStorageDOMEvents = <T>(store: StoreWithPersist<T>) => {
	const storageEventCallback = (e: StorageEvent) => {
		if (e.key === store.persist.getOptions().name && e.newValue) {
			store.persist.rehydrate();
		}
	};

	window.addEventListener("storage", storageEventCallback);

	return () => {
		window.removeEventListener("storage", storageEventCallback);
	};
};
```

This hook listens for changes in localStorage and updates the Zustand store accordingly, read more [here](https://docs.pmnd.rs/zustand/integrations/persisting-store-data#how-can-i-rehydrate-on-storage-event).

## A Practical Example: Theme Synchronization

Let's say we have a Zustand store that manages the theme of our application. We want the selected theme to be consistent across all tabs. Here's how we can achieve this:

```ts
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

import { withStorageDOMEvents } from "/path/to/withStorageDOMEvents";

const STORAGE_KEY = "theme-storage";

type ThemeState = {
	theme: "light" | "dark";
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
```

With this setup, whenever the theme state changes (i.e., a user changes the theme), it triggers a `storage` event. Our event listener, set up through `withStorageDOMEvents(useThemeStore)`, picks up this change and updates the Zustand store accordingly.

## Conclusion

In conclusion, even though Zustand does not natively support state synchronization between tabs, we can overcome this limitation by combining the power of Web API's Storage Event and Zustand's ease of use. The result is a robust and responsive state management system that ensures a consistent user experience across different tabs and sessions. The process may appear intricate at first, but once you understand the underlying concept and mechanism, it is relatively straightforward to implement.

---

> _"First say to yourself what you would be; and then do what you have to do." — Epictetus_

---
