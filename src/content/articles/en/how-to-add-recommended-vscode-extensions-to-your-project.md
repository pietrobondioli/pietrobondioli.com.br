---
lang: "en"
translationKey: "clnep9hla0006mr08wm0kqs9d"
containerName: "How to Add Your Recommended VSCode Extensions to Your Project"
slug: "how-to-add-recommended-vscode-extensions-to-your-project"
category: "How-to's"
title: "How to Add Your Recommended VSCode Extensions to Your Project"
publishedAt: "2023-10-06T14:27:00Z"
lastModified: "2023-10-06T14:27:00Z"
authorName: "Pietro Bondioli"
excerpt: "When working on a project, it's common for us to have extensions configured in our project that are essential for development. In this article, I'll show you how to add your recommended VSCode extensions to your project, so that all developers who works on it can install the recommended extensions with just one click."
imageUrl: "/assets/articles/9-how-to-add-recommended-vscode-extensions-to-your-project/cover-image.jpg"
imageAlt: "Jake, from Adventure Time, in a magical forest looking amazed at a VSCode extensions box."
legacyClaps: 0
---

# How to Add Your Recommended VSCode Extensions to Your Project

#### Written · Jul 13, 2023 / Published · Oct 06, 2023 · 4 min - Pietro Bondioli

When you're working on a project, especially in a team environment, it's essential that everyone is on the same page when it comes to tools and extensions. This not only enhances efficiency and productivity but also creates a more consistent and manageable work environment.

In Visual Studio Code (VSCode), one of the most popular tools amongst developers today, it is the possibility to add recommended extensions to your project. This is a great way to ensure that all developers involved in the project have access to the same tools and features, regardless of their experience or familiarity with the codebase. This is especially helpful for less experienced developers who might not be familiar with all the useful extensions available in VSCode.

In this article, I'm going to show you how to add your recommended VSCode extensions to your project.

## Creating the Recommended Extensions File

The first step to add recommended extensions to your project is to create a `.vscode/extensions.json` file in your project's root directory.

If the `.vscode` folder does not already exist, you'll have to create it first. Inside this folder, create a file called `extensions.json`. This file will be used to list all the extensions that you recommend for your project.

## Adding Extensions to the File

After you have created the `extensions.json` file, you can start adding your recommended extensions. Here is an example of how this can be done:

```json
{
	"recommendations": [
		"esbenp.prettier-vscode",
		"dbaeumer.vscode-eslint",
		"coenraads.bracket-pair-colorizer",
		"naumovs.color-highlight",
		"pkief.material-icon-theme"
	]
}
```

In this example, we are recommending the following extensions:

- Prettier - Code formatter (`esbenp.prettier-vscode`)
- ESLint (`dbaeumer.vscode-eslint`)
- Bracket Pair Colorizer (`coenraads.bracket-pair-colorizer`)
- Color Highlight (`naumovs.color-highlight`)
- Material Icon Theme (`pkief.material-icon-theme`)

You can find the extension identifier (e.g., `esbenp.prettier-vscode`) on the extension's detail page in the Visual Studio Code Marketplace.

## Sharing the Recommended Extensions with Your Team

After creating the `extensions.json` file and adding your recommended extensions, you need to share it with your team. The easiest way to do this is by including the `.vscode/extensions.json` file in your version control system (like Git, for instance).

When other developers clone the repository and open the project in VSCode, they will see a notification suggesting they install the recommended extensions. This makes setting up a consistent and productive development environment easy for everyone on the team.

## Conclusion

Adding recommended extensions to your VSCode project is an effective way to maintain a consistent development environment amongst your team members. This not only increase efficiency, but it is also highly beneficial for less experienced developers who may not be familiar with all the available extensions in VSCode. Check out my article on [my recommended VSCode extensions for React projects](/en-US/my-recommended-vscode-extensions-for-react-projects) as well.

---

> _"A good man will fulfill his duty without disturbances or fears, and he will fulfill the duty of a good man in such a way as to do nothing unworthy." — Seneca_

---
