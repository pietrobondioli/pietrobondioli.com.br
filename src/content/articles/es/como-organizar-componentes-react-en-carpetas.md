---
lang: "es"
translationKey: "clnk9szis000bmg08hv0w0fj1"
containerName: "How to Organize React Components in Folders"
slug: "como-organizar-componentes-react-en-carpetas"
category: "How-to's"
title: "Cómo organizar componentes React en carpetas"
publishedAt: "2023-10-10T12:01:00Z"
lastModified: "2023-10-10T12:02:00Z"
authorName: "Pietro Bondioli"
excerpt: "En este artículo, se mostrarán las ventajas de siempre crear una carpeta para cada componente React, y cómo organizar los archivos dentro de esta carpeta."
imageUrl: "/assets/articles/13-how-to-organize-react-components-in-folders/cover-image.jpg"
imageAlt: "Muchas estructuras de carpetas de proyectos de react con un chico en el medio mirando confundido."
legacyClaps: 0
---

# Cómo organizar componentes React en carpetas

##### Escrito · 15 de Jul, 2023 / Publicado · 10 de Oct, 2023 · 4 min - Pietro Bondioli

## Introducción

Mantener un proyecto React organizado es fundamental para garantizar la escalabilidad y el mantenimiento del código. En este artículo, exploraremos la ventaja de crear una carpeta para cada componente React y la mejor manera de organizar los archivos dentro de estas carpetas.

## ¿Por qué una carpeta para cada componente?

Al dividir cada componente en su propia carpeta, aseguramos que:

1. **Organización**: Facilita la localización de archivos relacionados con un componente específico.
2. **Separación de Responsabilidades**: Esto nos obliga a separar la lógica del componente, destacando las funciones de utilidad y las consultas.
3. **Escalabilidad**: Si el componente crece en complejidad, es fácil agregar archivos sin refactorizar toda la estructura.

## Estructura de carpeta recomendada

Al crear un nuevo componente, la estructura de la carpeta podría parecerse a esto:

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

## Explicación de cada archivo:

- **Component.tsx**: Este es el archivo principal que contiene la lógica del componente. Por ejemplo:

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

- **index.tsx**: Simplifica las importaciones de componentes en otros archivos. Ejemplo:

  ```tsx
  export { Component as default } from "./Component";
  export * from "./Component";
  ```

- **utils.ts**: Contiene funciones de utilidad relacionadas con el componente.

- **data.ts**: Puede contener datos estáticos o funciones de transformación de datos específicas del componente.

- **queries.ts**: Para componentes que necesitan buscar datos, este archivo puede contener todas las llamadas API necesarias.

- **useLogic.ts**: Si la lógica del componente es compleja, los hooks personalizados pueden colocarse aquí.

- **Component.spec.tsx**: Pruebas específicas para este componente.

## VSCode Snippets

Para acelerar el proceso de creación de componentes, recomiendo usar los snippets de VSCode. Aquí hay dos snippets útiles para este propósito:

1. Para crear un componente funcional React en TypeScript:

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
		"description": "Crear un componente funcional de react en typescript"
	}
}
```

2. Para exportar un componente:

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
		"description": "Exportación por defecto en index.ts para un componente funcional"
	}
}
```

Recomiendo verificar [mi artículo sobre snippets útiles para React](/es-ES/articulos/my-vscode-snippets-for-react) para ver más snippets útiles.

## Conclusión

Organizar componentes React en carpetas individuales puede parecer una tarea inicialmente agotadora, pero los beneficios en términos de mantenibilidad y escalabilidad son inmensos. Al adoptar este enfoque y utilizar herramientas como los snippets de VSCode, la eficiencia en el desarrollo puede ser notablemente mejorada.

---

> _"Si quieres mejorar, contente con ser considerado tonto e ignorante." — Epictetus_

---
