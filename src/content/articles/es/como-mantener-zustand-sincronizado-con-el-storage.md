---
lang: "es"
translationKey: "clnk9onut0006mg08doeq5mgr"
containerName: "How to Keep Zustand Synchronized with localStorage"
slug: "como-mantener-zustand-sincronizado-con-el-storage"
category: "How-to's"
title: "Cómo mantener Zustand sincronizado con el localStorage"
publishedAt: "2023-10-10T11:58:00Z"
lastModified: "2023-10-10T11:58:00Z"
authorName: "Pietro Bondioli"
excerpt: "Si alguna vez has utilizado Zustand con la funcionalidad de persistencia y necesitaste compartir estados entre pestañas, probablemente te has encontrado con el problema de que Zustand no mantiene los estados sincronizados entre las pestañas. En este artículo, mostraré cómo mantener Zustand sincronizado con el localStorage."
imageUrl: "/assets/articles/11-how-to-keep-zustand-sync-with-storage/cover-image.jpg"
imageAlt: "El oso zustand mirando en un espejo"
legacyClaps: 0
---

# Cómo Mantener Zustand Sincronizado con el localStorage

##### Escrito · 14 de Jul, 2023 / Publicado · 10 de Oct, 2023 · 4 min - Pietro Bondioli

## Introducción

Desarrollar un sistema de administración de estado sólido y eficiente es uno de los aspectos más desafiantes del desarrollo moderno de aplicaciones web. Zustand, una solución pequeña, fácil de usar y rápida para el manejo de estados, se está convirtiendo en una opción cada vez más popular para los desarrolladores. Sin embargo, surge un problema común al usar Zustand con la funcionalidad de persistencia cuando hay una necesidad de compartir estados entre pestañas. Este artículo tiene como objetivo guiarlo sobre cómo mantener Zustand sincronizado con el localStorage, un requisito crítico para mantener experiencias de usuario consistentes en diferentes pestañas.

## Zustand y Persistencia

Antes de profundizar en el problema de sincronización, hagamos un rápido repaso sobre Zustand y persistencia. Zustand nos permite administrar el estado global de nuestra aplicación con una API minimalista, lo que la hace muy directa y fácil de usar. La funcionalidad de persistencia de Zustand entra en juego cuando necesitamos que nuestro estado se guarde y se cargue a través de diferentes sesiones, lo cual se maneja a través del localStorage.

Sin embargo, Zustand no mantiene de forma nativa los estados sincronizados entre diferentes pestañas, lo que podría resultar en experiencias de usuario inconsistentes. Para superar esto, podemos usar el Evento de Almacenamiento de la Web API, que se dispara cada vez que se realiza un cambio en el objeto de Almacenamiento (localStorage en este caso).

## Sincronizando Zustand con localStorage

Consideremos el siguiente hook que crea un listener para los eventos de almacenamiento:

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

Este hook escucha los cambios en localStorage y actualiza la tienda Zustand en consecuencia, lee más [aquí](https://docs.pmnd.rs/zustand/integrations/persisting-store-data#how-can-i-rehydrate-on-storage-event).

## Un Ejemplo Práctico: Sincronización de Temas

Supongamos que tenemos una tienda Zustand que gestiona el tema de nuestra aplicación. Queremos que el tema seleccionado sea consistente en todas las pestañas. Así es como podemos lograr esto:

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

Con esta configuración, siempre que el estado del tema cambia (es decir, un usuario cambia el tema), se dispara un evento de `storage`. Nuestro _event listener_, configurado a través de `withStorageDOMEvents(useThemeStore)`, recoge este cambio y actualiza la tienda Zustand en consecuencia.

## Conclusión

En conclusión, aunque Zustand no admite de forma nativa la sincronización de estados entre pestañas, podemos superar esta limitación combinando el poder del Evento de Almacenamiento de la Web API y la facilidad de uso de Zustand. El resultado es un sistema de administración de estado sólido y receptivo que garantiza una experiencia de usuario coherente en diferentes pestañas y sesiones. El proceso puede parecer complejo al principio, pero una vez que entiendas el concepto y mecanismo subyacentes, es relativamente sencillo de implementar.

---

> _"Primero di para ti mismo lo que quisieras ser; y luego haz lo que tengas que hacer." — Epictetus_

---
