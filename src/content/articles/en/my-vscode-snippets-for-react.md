---
lang: "en"
translationKey: "clnnul176000il808rxs6tqx0"
containerName: "My VSCode Snippets for React"
slug: "my-vscode-snippets-for-react"
category: "How-to's"
title: "My VSCode Snippets for React"
publishedAt: "2023-10-13T00:05:00Z"
lastModified: "2023-10-13T00:05:00Z"
authorName: "Pietro Bondioli"
excerpt: "VSCode snippets can significantly speed up your React development. In this article, I will share my custom React snippets that have been aiding me in writing code more efficiently. From creating new components to implementing more complex functions, these snippets can help you make the development process smoother and less error-prone."
imageUrl: "/assets/articles/18-my-vscode-snippets-for-react/cover-image.png"
imageAlt: "A man with a smile on his face carrying a trash bag full of VSCode snippets, taking this bag through a very cheerful neighborhood."
legacyClaps: 0
---

# My VSCode Snippets for React

#### Written · Jul 18, 2023 / Published · Oct 12, 2023 · 6 min - Pietro Bondioli

As a developer, I find myself frequently using VSCode snippets to expedite the process of writing repetitive code. In this article, I will be sharing some custom React snippets that I've found incredibly useful in streamlining my development process, from creating new components to implementing more complex functions.

**NOTE:** For a step-by-step guide on how to create your own VSCode snippets for React, please refer to my previous article: [How to Create Your Own VSCode Snippets for React](/en-US/articles/how-to-create-your-own-vscode-snippets-for-react)

## TypeScript Functional Component (alias -> dtfc)

The `dtfc` snippet is designed to create a functional component in TypeScript + its props and its repective type.

Here's the snippet:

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

This snippet will help you create a functional component that accepts a type as its props. Simply type `dtfc` and it will generate the boilerplate code for your new component, using the directory name as the component's name.

For example, if you have a directory called `HelloWorld` and use the `dtfc` snippet, it will generate the following component:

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

This is particularly useful when you're dealing with numerous components in your project and want to save time on typing out the basic structure for each one.

## TypeScript Functional Component Without Props (alias -> dtnpfc)

The `dtnpfc` snippet is a simplified version of the `dtfc` snippet. It's designed for situations where you need to create a functional component that doesn't require props.

Here's the snippet:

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

Similar to `dtfc`, just type `dtnpfc` and it will generate the boilerplate code for your new component. The key difference is that this snippet will generate a component without props.

For example, if you're in a directory called `SimpleComponent` and you use the `dtnpfc` snippet, it will generate the following component:

```tsx
import React from "react";

export const SimpleComponent: React.FC = () => {
	return <div>SimpleComponent</div>;
};
```

This snippet comes in handy when you're creating simpler components that don't need to receive any props, saving you from writing the same boilerplate code repeatedly.

## TypeScript Functional Component Test (alias -> dtfct)

The `dtfct` snippet generates a test for a TypeScript React functional component using the Vitest testing framework and the Testing Library.

Here's the snippet:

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

This snippet helps to quickly create tests for your components. Simply type `dtfct` in your test file, and it will automatically generate a `describe` block with a single test case that checks if the component renders successfully.

For example, if you're writing a test for a component named `HelloWorld`, using the `dtfct` snippet will generate the following code:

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

This snippet not only speeds up the initial setup of your test files but also encourages best practices by creating a basic render test for every component.

## Default Index Export for `index.ts` files (alias -> efc)

The `efc` snippet is created to handle the default index exports for function components. This is particularly useful when you have multiple exports in a single file or directory and want to streamline the importing process elsewhere in your application.

Here's the snippet:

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

To use it, you simply have to type `efc` in your `index.ts` file within your component's directory, and it will generate the following code:

```ts
export { ComponentName as default } from "./ComponentName";
export * from "./ComponentName";
```

Where `ComponentName` is the name of the directory you're currently working in. This allows you to import the component (as well as any other exports from the component's file) more cleanly in other parts of your application. It'll be useful mainly if you follow the convention of creating a directory for each component, you can read more about it [here](/en-US/articles/how-to-organize-react-components-in-folders).

For example, instead of having:

```ts
import { ComponentName } from "../ComponentName/ComponentName";
```

You can simply write:

```ts
import ComponentName from "../ComponentName";
```

This keeps your import statements cleaner and makes managing exports in larger projects significantly easier.

## Zustand Store TypeScript (alias -> zts)

The `zts` snippet is a powerful tool for Zustand state management users. It's designed to create a boilerplate for a new Zustand store, which allows for a simple and effective state management in your React application.

Here's the snippet:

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

The usage of this snippet is simple - just type `zts` in a TypeScript file and it will generate the boilerplate for a new Zustand store. The store will have the basic structure, including the actions, state, and hooks to interact with the state. It also includes the use of the Immer middleware for easy state updates.

For example, if you're creating a `User` store, it will generate the following:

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

For more information on structuring Zustand stores, you can refer to my article on the topic [here](/en-US/articles/how-to-structure-your-zustand-stores).

## Zustand Persistent Store TypeScript (ztps)

The `ztps` snippet provides a way to set up persistent Zustand stores, leveraging local storage to maintain state even when the page is refreshed or closed.

Here's the snippet:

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

To use this snippet, type `ztps` in a TypeScript file. It will generate a boilerplate for a new Zustand store with persistence set up (using localStorage).

For instance, if you're creating a `User` store, it will generate:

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

With this setup, the state of the `User` store will persist through page refreshes and closures. This is particularly useful when dealing with things like user sessions or other important data that should not be lost upon page refresh.

## Default TypeScript Helper Class (alias -> dtshc)

The `dtshc` snippet is designed for creating TypeScript helper classes in an efficient manner. These helper classes can be used to encapsulate utility functions and common operations within your application.

Here's the snippet:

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

To use this snippet, you simply type `dtshc` in a TypeScript file. The prefix `dtshc` is short for "default TypeScript helper class". After invoking the snippet, you just need to provide the name of your helper class and the functions it should contain.

For example, if we have a helper class named `Date`, it might look something like this:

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

In this example, the `DateHelper` class contains two methods: `formatDate` and `parseDate`. By exporting an instance of this class (`dateHelper`), we can easily import and use these utility methods across our application.

## Conclusion

VSCode snippets offer an easy and efficient way to speed up your React development process. They can significantly reduce boilerplate code and boost your productivity.

The beauty of custom snippets is that they can be tailored to your specific needs and coding style. Feel free to customize and add your snippets as you see fit. And remember, the aim is to make your development process smoother and less error-prone.

If you want to dive deeper into creating your own VSCode snippets for React, be sure to check out my article: [How to Create Your Own VSCode Snippets for React](/en-US/articles/how-to-create-your-own-vscode-snippets-for-react).

---

> _"There could be no justice, unless there were also injustice; no courage, unless there were cowardice; no truth, unless there were falsehood." — Chrysippus_

---
