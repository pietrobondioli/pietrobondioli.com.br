---
lang: "es"
translationKey: "clnep9hla0006mr08wm0kqs9d"
containerName: "How to Add Your Recommended VSCode Extensions to Your Project"
slug: "como-agregar-extensiones-recomendadas-de-vscode-a-tu-proyecto"
category: "How-to's"
title: "Cómo agregar tus extensiones recomendadas de VSCode a tu proyecto"
publishedAt: "2023-10-06T14:30:00Z"
lastModified: "2023-10-06T14:29:00Z"
authorName: "Pietro Bondioli"
excerpt: "Cuando estamos trabajando en un proyecto, es común que tengamos extensiones configuradas en nuestro proyecto que son esenciales para el desarrollo. En este artículo, te mostraré cómo agregar tus extensiones recomendadas de VSCode a tu proyecto, para que todos los desarrolladores que trabajen en él puedan instalar las extensiones recomendadas con solo un clic."
imageUrl: "/assets/articles/9-how-to-add-recommended-vscode-extensions-to-your-project/cover-image.jpg"
imageAlt: "Jake, de Hora de Aventura, en un bosque mágico mirando asombrado a una caja de extensiones de VSCode."
legacyClaps: 0
---

# Cómo agregar tus extensiones recomendadas de VSCode a tu proyecto

##### Escrito · 13 de Jul, 2023 / Publicado · 06 de Oct, 2023 · 4 min - Pietro Bondioli

Cuando estás trabajando en un proyecto, especialmente en un entorno de equipo, es esencial que todos estén en la misma página en lo que respecta a herramientas y extensiones. Esto no solo mejora la eficiencia y la productividad, sino que también crea un entorno de trabajo más consistente y manejable.

En Visual Studio Code (VSCode), una de las herramientas más populares entre los desarrolladores hoy en día, existe la posibilidad de agregar extensiones recomendadas a tu proyecto. Esta es una excelente manera de garantizar que todos los desarrolladores involucrados en el proyecto tengan acceso a las mismas herramientas y características, independientemente de su experiencia o familiaridad con la base de código. Esto es especialmente útil para los desarrolladores menos experimentados que pueden no estar familiarizados con todas las útiles extensiones disponibles en VSCode.

En este artículo, voy a mostrarte cómo agregar tus extensiones recomendadas de VSCode a tu proyecto.

## Creación del archivo de extensiones recomendadas

El primer paso para agregar extensiones recomendadas a tu proyecto es crear un archivo `.vscode/extensions.json` en el directorio raíz de tu proyecto.

Si la carpeta `.vscode` aún no existe, primero tendrás que crearla. Dentro de esta carpeta, crea un archivo llamado `extensions.json`. Este archivo se usará para enumerar todas las extensiones que recomiendas para tu proyecto.

## Agregando extensiones al archivo

Después de crear el archivo `extensions.json`, puedes comenzar a agregar tus extensiones recomendadas. Aquí te dejo un ejemplo de cómo se puede hacer:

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

En este ejemplo, estamos recomendando las siguientes extensiones:

- Prettier - Code formatter (`esbenp.prettier-vscode`)
- ESLint (`dbaeumer.vscode-eslint`)
- Bracket Pair Colorizer (`coenraads.bracket-pair-colorizer`)
- Color Highlight (`naumovs.color-highlight`)
- Material Icon Theme (`pkief.material-icon-theme`)

Puedes encontrar el identificador de la extensión (por ejemplo, `esbenp.prettier-vscode`) en la página de detalles de la extensión en Visual Studio Code Marketplace.

## Compartiendo las extensiones recomendadas con tu equipo

Después de crear el archivo `extensions.json` y agregar tus extensiones recomendadas, necesitas compartirlo con tu equipo. La forma más fácil de hacerlo es incluir el archivo `.vscode/extensions.json` en tu sistema de control de versiones (como Git, por ejemplo).

Cuando otros desarrolladores clonen el repositorio y abran el proyecto en VSCode, verán una notificación que les sugiere instalar las extensiones recomendadas. Esto facilita la configuración de un entorno de desarrollo consistente y productivo para todos en el equipo.

## Conclusión

Agregar extensiones recomendadas a tu proyecto de VSCode es una manera efectiva de mantener un entorno de desarrollo consistente entre los miembros de tu equipo. Esto no solo aumenta la eficiencia, sino que también es muy útil para desarrolladores menos experimentados que pueden no estar familiarizados con todas las extensiones disponibles en VSCode. Consulta también mi artículo sobre [mis extensiones recomendadas de VSCode para proyectos de React](/es-ES/mis-extensiones-recomendadas-de-vscode-para-proyectos-de-react).

---

> _"Un hombre bueno cumplirá con su deber sin perturbaciones ni miedos, y cumplirá el deber de un hombre bueno de tal manera que no haga nada indigno." — Seneca_

---
