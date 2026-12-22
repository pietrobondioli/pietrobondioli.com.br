---
lang: "en"
translationKey: "clnk9szis000bmg08hv0w0fj1"
containerName: "How to Organize React Components in Folders"
slug: "how-to-organize-react-components-in-folders"
category: "How-to's"
title: "How to Organize React Components in Folders"
publishedAt: "2023-10-10T12:00:00Z"
lastModified: "2023-10-10T12:00:00Z"
authorName: "Pietro Bondioli"
excerpt: "This article will show the advantages of always creating a folder for each React component, and how to organize the files within that folder."
imageUrl: "/assets/articles/13-how-to-organize-react-components-in-folders/cover-image.jpg"
imageAlt: "A lot of react project's folder structures with a guy in the middle looking confused."
legacyClaps: 0
---

# How to Organize React Components in Folders

#### Written · Jul 15, 2023 / Published · Oct 10, 2023 · 4 min - Pietro Bondioli

## Introduction

Keeping a React project organized is crucial to ensure code scalability and maintenance. In this article, we'll explore the advantage of creating a folder for each React component and the best way to organize the files within those folders.

## Why a folder for each component?

By splitting each component into its own folder, we ensure that:

1. **Organization**: It makes it easier to locate files related to a specific component.
2. **Separation of Responsibilities**: This forces us to separate the component's logic, highlighting utility functions and queries.
3. **Scalability**: If the component grows in complexity, it's easy to add files without refactoring the whole structure.

## Recommended Folder Structure

When creating a new component, the folder structure might look like this:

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

## Explanation of each file:

- **Component.tsx**: This is the main file containing the component's logic. For instance:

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

- **index.tsx**: Simplifies the import of components in other files. Example:

  ```tsx
  export { Component as default } from "./Component";
  export * from "./Component";
  ```

- **utils.ts**: Contains utility functions related to the component.

- **data.ts**: May contain static data or data transformation functions specific to the component.

- **queries.ts**: For components that need to fetch data, this file can contain all the necessary API calls.

- **useLogic.ts**: If the component's logic is complex, custom hooks could be placed here.

- **Component.spec.tsx**: Specific tests for this component.

## VSCode Snippets

To speed up the process of creating components, I recommend using VSCode snippets. Here are two useful snippets for this purpose:

1. To create a TypeScript React functional component:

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

2. To export a component:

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

I recommend checking out [my full article on useful React snippets](/es-ES/articulos/my-vscode-snippets-for-react) for more useful snippets.

## Conclusion

Organizing React components in individual folders may seem like an initially daunting task, but the benefits in terms of maintainability and scalability are immense. By adopting this approach and utilizing tools like VSCode snippets, development efficiency can be notably enhanced.

---

> _"If you want to improve, be content to be thought foolish and stupid." — Epictetus_

---
