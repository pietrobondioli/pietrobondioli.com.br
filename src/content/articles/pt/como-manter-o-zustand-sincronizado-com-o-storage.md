---
lang: "pt"
translationKey: "clnk9onut0006mg08doeq5mgr"
containerName: "How to Keep Zustand Synchronized with localStorage"
slug: "como-manter-o-zustand-sincronizado-com-o-storage"
category: "How-to's"
title: "Como manter o Zustand sincronizado com o localStorage"
publishedAt: "2023-10-10T11:59:00Z"
lastModified: "2023-10-10T11:59:00Z"
authorName: "Pietro Bondioli"
excerpt: "Se você já usou Zustand com a funcionalidade de persistência e precisou compartilhar estados entre abas, provavelmente encontrou o problema de que Zustand não mantém os estados sincronizados entre as abas. Neste artigo, mostrarei como manter o seu store sincronizado com o localStorage."
imageUrl: "/assets/articles/11-how-to-keep-zustand-sync-with-storage/cover-image.jpg"
imageAlt: "O urso zustand olhando para um espelho"
legacyClaps: 0
---

# Como Manter o Zustand Sincronizado com o localStorage

##### Escrito · 14 de Jul, 2023 / Publicado · 10 de Out, 2023 · 4 min - Pietro Bondioli

## Introdução

Desenvolver um sistema robusto e eficiente de gerenciamento de estados é um dos aspectos mais desafiadores do desenvolvimento moderno de aplicações web. Zustand, uma solução pequena, fácil de usar e rápida para gerenciamento de estados, está se tornando uma escolha cada vez mais popular para os desenvolvedores. No entanto, surge um problema comum ao usar Zustand com a funcionalidade de persistência quando há a necessidade de compartilhar estados entre abas. Este artigo visa orientá-lo sobre como manter o Zustand sincronizado com o localStorage, uma exigência crítica para manter a experiência do usuário consistente em diferentes abas.

## Zustand e Persistência

Antes de mergulhar no problema de sincronização, vamos fazer uma rápida revisão sobre Zustand e persistência. Zustand nos permite gerenciar o estado global de nossa aplicação com uma API minimalista, tornando-o muito direto e fácil de usar. A funcionalidade de persistência do Zustand entra em jogo quando precisamos que nosso estado seja salvo e carregado em diferentes sessões, o que é feito via localStorage.

No entanto, Zustand não mantém nativamente os estados sincronizados entre diferentes abas, o que pode resultar em experiências de usuário inconsistentes. Para superar isso, podemos usar o Evento de Armazenamento da Web API, que é acionado sempre que uma alteração é feita no objeto de Armazenamento (localStorage neste caso).

## Sincronizando Zustand com localStorage

Vamos considerar o seguinte hook que cria um ouvinte de eventos para eventos de armazenamento:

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

Este hook escuta por alterações no localStorage e atualiza o armazenamento Zustand de acordo, leia mais [aqui](https://docs.pmnd.rs/zustand/integrations/persisting-store-data#how-can-i-rehydrate-on-storage-event).

## Um Exemplo Prático: Sincronização de Temas

Digamos que temos um armazenamento Zustand que gerencia o tema de nossa aplicação. Queremos que o tema selecionado seja consistente em todas as abas. Veja como podemos conseguir isso:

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

Com esta configuração, sempre que o estado do tema muda (ou seja, um usuário muda o tema), ele aciona um evento de `storage`. Nosso _event listener_, configurado usando `withStorageDOMEvents(useThemeStore)`, detecta essa mudança e atualiza o store de acordo.

## Conclusão

Embora Zustand não suporte nativamente a sincronização de estados entre abas, podemos superar essa limitação combinando o poder do Evento de Armazenamento da Web API e a facilidade de uso do Zustand. O resultado é um sistema robusto e responsivo de gerenciamento de estados que garante uma experiência de usuário consistente em diferentes abas e sessões. O processo pode parecer complexo à primeira vista, mas uma vez que você entenda o conceito e mecanismo subjacentes, é relativamente simples de implementar.

---

> _"Primeiro diga a si mesmo o que você gostaria de ser; e depois faça o que tem que fazer." — Epictetus_

---
