---
lang: "es"
translationKey: "clneoeosm0000l208dekepsq7"
containerName: "How to Structure Your Zustand Stores"
slug: "como-estructurar-sus-stores-zustand"
category: "How-to's"
title: "Cómo Estructurar Sus stores Zustand"
publishedAt: "2023-10-06T14:14:00Z"
lastModified: "2023-10-06T14:14:00Z"
authorName: "Pietro Bondioli"
excerpt: "Los stores Zustand son una excelente forma de manejar el estado de su aplicación React, pero si no se manejan con cuidado, pueden convertirse en un desastre. En este artículo, mostraré cómo estructurar sus stores de manera que sean más fáciles de manejar. Estandarizando la estructura de sus stores, muchas tareas se vuelven más fáciles, como crear snippets para crear nuevos stores, crear funcionalidades para limpiar stores, y mucho más."
imageUrl: "/assets/articles/8-how-to-structure-your-zustand-stores/cover-image.jpg"
imageAlt: "El zustand oso vestido con un traje."
legacyClaps: 0
---

# Cómo Estructurar Sus stores Zustand

##### Escrito · 12 de Jul, 2023 / Publicado · 06 de Oct, 2023 · 4 min - Pietro Bondioli

Al tratar con el estado de una aplicación React, los stores Zustand ofrecen una solución poderosa y flexible. Pero la flexibilidad de Zustand también puede ser una espada de doble filo. Si no se manejan cuidadosamente, los stores Zustand pueden convertirse rápidamente en un desorden y ser difíciles de mantener. En este artículo, proporcionaré una guía para estructurar sus stores Zustand, aumentando la legibilidad, la mantenibilidad y la eficiencia general.

## Introducción a Zustand

Zustand, una solución minimalista de gestión de estado para React, permite que los desarrolladores se centren en la lógica de la aplicación en lugar de las complejidades de organizar los componentes para compartir el estado a través de las props. Su API directa simplifica la gestión del estado, permitiendo una estructura más intuitiva para los stores en cualquier proyecto.

El siguiente ejemplo muestra cómo puede crear un store Zustand:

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

Si la función `withStorageDOMEvents` llamó tu atención y tienes curiosidad sobre ella, puedes aprender más en mi artículo sobre el tema: [Cómo Mantener Zustand Sincronizado con el localStorage](/es-ES/articulos/como-mantener-zustand-sincronizado-con-el-localStorage).

## Organizando y Tipando los stores Zustand

En el ejemplo anterior, el store Zustand está claramente dividido en partes claras: El `ThemeState`, `ThemeActions`, y `ThemeStore`. El `ThemeState` mantiene el tema actual, `ThemeActions` especifica acciones que modifican el estado, y `ThemeStore` reúne el estado y las acciones.

Esta estructura ayuda a mantener la separación de preocupaciones entre el estado actual y las acciones que lo modifican. Esta claridad hace que sus stores Zustand sean más fáciles de entender y mantener. Además, tener un patrón consistente para estructurar sus stores Zustand proporciona un beneficio adicional de simplificar la creación de nuevos stores.

Con el uso de snippets, el código boilerplate puede generarse rápidamente, proporcionando un punto de partida consistente para cada nuevo store. Echemos un vistazo a los siguientes dos ejemplos de snippets que corresponden a la estructura presentada en nuestro ejemplo:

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

Cada snippet sigue la misma estructura de store, y ofrece una forma rápida de comenzar a crear un store Zustand con solo unos pocos golpes de teclado. El primer snippet, `zustand-store-ts`, se utiliza para crear un store Zustand general, mientras que el segundo snippet, `zustand-persistent-store-ts`, se utiliza para crear un store Zustand persistente. Note que opté por configurar immer por defecto en ambos snippets (ya que para mí es indispensable al usar Zustand), pero puedes eliminarlo fácilmente si no quieres usarlo. Estos snippets pueden ser personalizados según sea necesario y agregados directamente en tu IDE.

Si eres nuevo en la creación y uso de snippets, consulta mis artículos sobre el tema: [Cómo Crear Tus Propios Snippets de VSCode para React](/es-ES/articulos/como-crear-tus-propios-snippets-de-vscode-para-react) y [Mis Snippets de VSCode para React](/es-ES/articulos/mis-snippets-de-vscode-para-react).

## Conclusión

Organizar tus stores Zustand puede parecer un esfuerzo adicional inicial. Sin embargo, a medida que tu aplicación crece en complejidad, esta inversión inicial de tiempo rendirá dividendos. Manteniendo tu estado y acciones claramente separados, aumentarás la legibilidad y la mantenibilidad de tu base de código, lo que a su vez aumentará tu productividad. Además, al adoptar un patrón estándar para los stores Zustand, abres la puerta a mecanismos ahorradores de tiempo como los snippets de código boilerplate. Por lo tanto, invierte tiempo en organizar tus stores Zustand ahora, y recoge los beneficios más tarde.

---

> _"No puedo escapar de la muerte, pero al menos puedo escapar del miedo a ella." — Marcus Aurelius_

---
