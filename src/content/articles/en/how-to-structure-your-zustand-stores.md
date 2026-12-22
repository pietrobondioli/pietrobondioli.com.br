---
lang: "en"
translationKey: "clneoeosm0000l208dekepsq7"
containerName: "How to Structure Your Zustand Stores"
slug: "how-to-structure-your-zustand-stores"
category: "How-to's"
title: "How to Structure Your Zustand Stores"
publishedAt: "2023-10-06T14:03:00Z"
lastModified: "2023-10-06T14:03:00Z"
authorName: "Pietro Bondioli"
excerpt: "Zustand stores are a great way to manage the state of your React application, but if you're not careful, they can become a mess. In this article, I will show you how to structure your stores in a way to make them easier to manage. By standardizing the structure of your stores, various tasks become easier, such as creating snippets to create new stores, creating features to clear stores, and much more."
imageUrl: "/assets/articles/8-how-to-structure-your-zustand-stores/cover-image.jpg"
imageAlt: "The zustand bear wearing a suit."
legacyClaps: 0
---

# How to Structure Your Zustand Stores

#### Written · Jul 12, 2023 / Published · Oct 06, 2023 · 4 min - Pietro Bondioli

When dealing with the state of a React application, Zustand stores offer a powerful and flexible solution. But the flexibility of Zustand can also be a double-edged sword. If not handled carefully, Zustand stores can quickly become hard to maintain and unorganized. In this article, I will provide a guide to structuring your Zustand stores, increasing readability, maintainability, and overall efficiency.

## Introduction to Zustand

Zustand, a minimalist state-management solution for React, allows developers to focus on application logic rather than the complexities of organizing components to share state via props. Its straightforward API simplifies state management, enabling a more intuitive structure for the store in any project.

The following example demonstrates how you can create a Zustand store:

```js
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

If the `withStorageDOMEvents` function caught your attention and you're curious about it, you can learn more in my article on the subject: [How to Keep Zustand Synchronized with localStorage](/en/assets/articles/how-to-keep-zustand-synchronized-with-storage).

## Organizing and Typing Zustand Stores

In the example above, the Zustand store is neatly divided into clear parts: The `ThemeState`, `ThemeActions`, and `ThemeStore`. The `ThemeState` holds the current theme, `ThemeActions` specifies actions that modify the state, and `ThemeStore` merges the state and actions together.

This structure helps to maintain separation of concerns between the actual state and the actions that modify it. This clarity makes your Zustand stores easier to understand and maintain. Furthermore, having a consistent pattern for structuring your Zustand stores provides an additional benefit of simplifying the creation of new stores.

With the use of snippets, boilerplate code can be quickly generated, providing a consistent starting point for each new store. Let's take a look at the following two examples of snippets that match the structure presented in our example:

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

Each snippet follows the same store structure, and offers a quick way to start creating a Zustand store with just a few keystrokes. The first snippet, `zustand-store-ts`, is used for creating a general Zustand store, while the second snippet, `zustand-persistent-store-ts`, is used for creating a persistent Zustand store. Note that I choose to let immer configured by default on both snippets (since for me it's a must-have when using Zustand), but you can easily remove it if you don't want to use it. These snippets can be customized as needed, and added directly into your IDE.

If you are new to creating and using snippets, refer to my articles on the subject: [How to Create Your Own VSCode Snippets for React](/en-US/articles/how-to-create-your-own-vscode-snippets-for-react) and [My VSCode Snippets for React](/en-US/articles/my-vscode-snippets-for-react).

## Conclusion

Organizing your Zustand stores might seem like an additional upfront effort. However, as your application grows in complexity, this initial time investment will pay dividends. By keeping your state and actions clearly separated, you'll increase readability and maintainability of your codebase, which in turn will boost your productivity. Moreover, by adopting a standard pattern for Zustand stores, you open the door to time-saving mechanisms like boilerplate code snippets. So, invest time in organizing your Zustand stores now, and reap the benefits later.

---

> _"I cannot escape death, but at least I can escape the fear of it." — Marcus Aurelius_

---
