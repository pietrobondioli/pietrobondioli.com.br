---
lang: "en"
translationKey: "clnazcto40006mg08v3nkbf70"
containerName: "How to Create Your Own VSCode Snippets"
slug: "how-to-create-your-own-vscode-snippets"
category: "How-to's"
title: "How to Create Your Own VSCode Snippets"
publishedAt: "2023-10-04T15:54:00Z"
lastModified: "2023-10-04T15:54:00Z"
authorName: "Pietro Bondioli"
excerpt: "In this article, you will learn the basics of how to create your own VSCode snippets."
imageUrl: "/assets/articles/5-how-to-create-your-own-vscode-snippets/cover-image.jpg"
imageAlt: "The monkey of Lion King holding a box with VSCode extensions getting out of it."
legacyClaps: 0
---

# How to Create Your Own VSCode Snippets

#### Written - Jul 10, 2023 · Published - Oct 04, 2023 · 4 min - Pietro Bondioli

Visual Studio Code (VSCode) snippets are small portions of code that can be reused in your projects, speeding up workflow and boosting productivity. This article will guide you on how to create your own snippets, allowing you to customize your development environment.

## Introduction to snippets

Snippets are a way to save time when programming, as they allow developers to reuse predefined pieces of code instead of typing them repeatedly. By creating your own snippets, you can tailor VSCode to better fit your development style/routine.

## How to add project-specific snippets

To add a snippet specific to a project, you'll need to create a `.vscode/snippets.json` file at the root of your project. Here's an example of what the file might look like:

```json
{
	"Log to console": {
		"scope": "javascript,typescript",
		"prefix": "log",
		"body": ["console.log($1);"],
		"description": "Log output to console"
	}
}
```

In the above example, whenever you type "log" and press `TAB` in your JavaScript or TypeScript code, VSCode will automatically fill in `console.log();` for you.

## How to add user snippets

To add snippets that will be available in all of your projects, you'll need to use the VSCode command palette.

1. Open the command palette with `Ctrl+Shift+P` (Linux, Windows), `Cmd+Shift+P` (Mac), or `F1`.
2. Type "User Snippets" and select the option.
3. Choose the language for which you want to add the snippet or create a new global snippet file.
4. Add your snippet to the opened `.json` file, in the same way you would for a project-specific snippet.

## Snippet properties

Each snippet contains several properties that define its behavior:

- **scope**: Defines the languages in which the snippet can be used.
- **prefix**: Defines the text trigger for the snippet.
- **body**: Defines the content of the snippet.
- **description**: Defines the snippet's description.

Language identifiers (for the `scope` property) can be found at [code.visualstudio.com/docs/languages/identifiers](https://code.visualstudio.com/docs/languages/identifiers).

## Useful variables

In addition, there are several useful variables that you can use when creating snippets, such as:

- **CLIPBOARD**: Accesses the current content of the clipboard.
- **TM_FILENAME_BASE**: Returns the current file's name without the extension.
- **TM_SELECTED_TEXT**: Returns the currently selected text.
- **TM_DIRECTORY**: Returns the current directory path.

In addition to the above, there are many other available variables. You can find a complete list at [code.visualstudio.com/docs/editor/userdefinedsnippets#\_variables](https://code.visualstudio.com/docs/editor/userdefinedsnippets#_variables).

## Conclusion

This article provided a basic introduction to creating snippets in VSCode. For more complex uses, refer to the official VSCode documentation at [code.visualstudio.com/docs/editor/userdefinedsnippets](https://code.visualstudio.com/docs/editor/userdefinedsnippets).

---

> _"Be tolerant with others and strict with yourself." — Marcus Aurelius_

---
