---
lang: "es"
translationKey: "clnnul176000il808rxs6tqx0"
containerName: "My VSCode Snippets for React"
slug: "mis-snippets-vscode-para-react"
category: "How-to's"
title: "Mis Snippets VSCode para React"
publishedAt: "2023-10-13T00:06:00Z"
lastModified: "2023-10-13T00:06:00Z"
authorName: "Pietro Bondioli"
excerpt: "Los snippets de VSCode pueden acelerar significativamente tu desarrollo en React. En este artículo, compartiré mis snippets personalizados de React que me han ayudado a escribir código de manera más eficiente. Desde la creación de nuevos componentes hasta la implementación de funciones más complejas, estos snippets pueden ayudarte a hacer que el proceso de desarrollo sea más fluido y con menos errores."
imageUrl: "/assets/articles/18-my-vscode-snippets-for-react/cover-image.png"
imageAlt: "Un hombre con una sonrisa en el rostro llevando una bolsa de basura llena de snippets de VSCode, llevando esta bolsa por un vecindario muy alegre."
legacyClaps: 0
---

# Mis Snippets VSCode para React

##### Escrito · 18 de Jul, 2023 / Publicado · 12 de Oct, 2023 · 6 min - Pietro Bondioli

Como desarrollador, a menudo me encuentro usando snippets de VSCode para acelerar el proceso de escritura de código repetitivo. En este artículo, compartiré algunos snippets personalizados de React que están siendo extremadamente útiles para optimizar mi proceso de desarrollo, desde la creación de nuevos componentes hasta la implementación de funciones más complejas.

**NOTA:** Para una guía paso a paso sobre cómo crear tus propios snippets de VSCode para React, consulta mi artículo: [Cómo Crear Tus Propios Snippets de VSCode para React](/pt-BR/artigos/como-criar-seus-proprios-snippets-vscode-para-react)

## Componente Funcional TypeScript (alias -> dtfc)

El snippet `dtfc` está diseñado para crear un componente funcional en TypeScript + las props del componente y su respectivo tipado.

Aquí está el snippet:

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

Solo tienes que escribir `dtfc` y generará el código boilerplate para tu nuevo componente, utilizando el nombre del directorio como el nombre del componente.

Por ejemplo, si tienes un directorio llamado `HelloWorld` y usas el snippet `dtfc`, generará el siguiente componente:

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

Esto es particularmente útil cuando estás lidiando con numerosos componentes en tu proyecto y quieres ahorrar tiempo escribiendo la estructura básica para cada uno.

## Componente Funcional TypeScript Sin Props (alias -> dtnpfc)

El snippet `dtnpfc` es una versión simplificada del snippet `dtfc`. Está diseñado para situaciones en las que necesitas crear un componente funcional que no requiere props.

Aquí está el snippet:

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

Similar al `dtfc`, solo tienes que escribir `dtnpfc` y generará el código boilerplate para tu nuevo componente. La principal diferencia es que este snippet generará un componente funcional sin props.

Por ejemplo, si estás en un directorio llamado `SimpleComponent` y usas el snippet `dtnpfc`, generará el siguiente componente:

```tsx
import React from "react";

export const SimpleComponent: React.FC = () => {
	return <div>SimpleComponent</div>;
};
```

Este snippet es útil cuando estás creando componentes más simples que no necesitan recibir props, ahorrándote la escritura del mismo código boilerplate repetidamente.

## Prueba Unitaria para Componente Funcional TypeScript (alias -> dtfct)

El snippet `dtfct` genera una prueba para un componente funcional React TypeScript utilizando el framework de pruebas Vitest y la Testing Library.

Aquí está el snippet:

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

Este snippet te ayuda a crear rápidamente pruebas para tus componentes. Solo tienes que escribir `dtfct` en tu archivo de prueba, y generará automáticamente un bloque `describe` con un solo caso de prueba que verifica si el componente se renderiza con éxito.

Por ejemplo, si estás escribiendo una prueba para un componente llamado `HelloWorld`, usando el snippet `dtfct` generará el siguiente código:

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

Este snippet no solo acelera la configuración inicial de tus archivos de prueba, sino que también fomenta las mejores prácticas, creando una prueba básica de renderizado para cada componente.

## Exportación predeterminada para archivos `index.ts` (alias -> efc)

El snippet `efc` se utiliza en archivos `index.ts`, que se usa para indexar y evitar duplicaciones al hacer imports. Esto es particularmente útil cuando tienes varias exportaciones en un solo archivo o directorio y deseas optimizar el proceso de importación en otras partes de tu aplicación.

Aquí está el snippet:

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

Para usarlo, simplemente tienes que escribir `efc` en tu archivo `index.ts` dentro del directorio de tu componente, y generará el siguiente código:

```ts
export { ComponentName as default } from "./ComponentName";
export * from "./ComponentName";
```

Donde `ComponentName` es el nombre del directorio en el que estás trabajando actualmente. Esto te permite importar el componente (así como cualquier otra exportación del archivo del componente) de manera más limpia en otras partes de tu aplicación. Esto será especialmente útil si sigues la convención de crear un directorio para cada componente. Puedes leer más sobre esto [aquí](/pt-BR/artigos/como-organizar-componentes-react-em-pastas).

Por ejemplo, en lugar de tener:

```ts
import { ComponentName } from "../ComponentName/ComponentName";
```

Puedes simplemente escribir:

```ts
import ComponentName from "../ComponentName";
```

Esto mantiene tus declaraciones de importación más limpias y facilita la gestión de las exportaciones en proyectos más grandes.

## Zustand Store TypeScript (alias -> zts)

El snippet `zts` es una poderosa herramienta para los usuarios del gestor de estado Zustand. Está diseñado para crear un boilerplate para un store Zustand, lo cual ayuda en la gestión de estados de tu aplicación de una manera sencilla y efectiva.

Aquí está el snippet:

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

Usar este snippet es simple: solo tienes que escribir `zts` en un archivo TypeScript y generará el boilerplate para un nuevo store Zustand. El store tendrá la estructura básica, incluyendo las acciones, el estado y los hooks para interactuar con el estado. También incluye el uso del middleware Immer para actualizaciones de estado fáciles.

Por ejemplo, si estás creando un store `User`, generará lo siguiente:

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

Para más información sobre la estructuración de stores Zustand, consulta mi artículo sobre el tema: [Cómo estructurar tus stores Zustand](/pt-BR/artigos/como-estruturar-seus-stores-zustand).

## Zustand Store Persistente TypeScript (alias -> ztps)

El snippet `ztps` proporciona una forma de configurar stores Zustand persistentes, aprovechando el almacenamiento local para mantener el estado incluso cuando la página se actualiza o se cierra.

Aquí está el snippet:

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

Para usar este snippet, escribe `ztps` en un archivo TypeScript. Generará un boilerplate para un nuevo store Zustand con persistencia configurada (usando el localStorage).

Por ejemplo, si estás creando un store `User`, generará:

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

Con esta configuración, el estado del store `User` persistirá a través de las actualizaciones y cierres de página. Esto es particularmente útil al tratar con cosas como las sesiones de usuario u otros datos importantes que no deben perderse al actualizar la página.

## Clase Auxiliar TypeScript (alias -> dtshc)

El snippet `dtshc` está diseñado para crear clases auxiliares TypeScript de manera eficiente. Estas clases auxiliares pueden utilizarse para encapsular funciones utilitarias y operaciones comunes dentro de tu aplicación.

Aquí está el snippet:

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

Para usar este snippet, simplemente escribe `dtshc` en un archivo TypeScript. Después de invocar el snippet, solo necesitas proporcionar el nombre de tu clase auxiliar y las funciones que debe contener.

Por ejemplo, si tienes una clase auxiliar llamada `Date`, podría ser algo así:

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

En este ejemplo, la clase `DateHelper` contiene dos métodos: `formatDate` y `parseDate`. Al exportar una instancia de esta clase (`dateHelper`), podemos importar y utilizar fácilmente estos métodos utilitarios en toda nuestra aplicación.

## Conclusión

Los snippets de VSCode ofrecen una forma fácil y eficiente de acelerar tu proceso de desarrollo React. Pueden reducir significativamente el código boilerplate y aumentar tu productividad.

La belleza de los snippets personalizados es que pueden adaptarse a tus necesidades específicas y a tu estilo de codificación. Siéntete libre de personalizar y añadir tus propios snippets como consideres apropiado. Y recuerda, el objetivo es hacer que tu proceso de desarrollo sea más fluido y menos propenso a errores.

Si deseas profundizar en la creación de tus propios snippets de VSCode para React, no dejes de leer mi artículo: [Cómo Crear Tus Propios Snippets de VSCode para React](/pt-BR/artigos/como-criar-seus-proprios-snippets-vscode-para-react).

---

> _"No podría haber justicia, a menos que también hubiera injusticia; ningún valor, a menos que hubiera cobardía; ninguna verdad, a menos que hubiera falsedad." — Chrysippus_

---
