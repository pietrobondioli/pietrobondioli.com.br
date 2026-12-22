---
lang: "pt"
translationKey: "clnk9k79j0000ky08em6io17f"
containerName: "How to Use a Hook to Lock Scrolling on React - No External Libraries Required"
slug: "como-bloquear-o-scroll-no-react"
category: "How-to's"
title: "Como Usar um Hook para Bloquear o Scroll no React - Sem a Necessidade de Bibliotecas Externas"
publishedAt: "2023-10-10T11:56:00Z"
lastModified: "2023-10-10T11:56:00Z"
authorName: "Pietro Bondioli"
excerpt: "Neste artigo irei apresentar um simples hook que pode ser usado para bloquear o scroll no React, sem a necessidade de instalar nenhuma lib externa."
imageUrl: "/assets/articles/10-how-to-lock-scrolling-on-react/cover-image.jpg"
imageAlt: "Um segurança bloqueando a passagem para uma barra de rolagem."
legacyClaps: 0
---

# Como Usar um Hook para Bloquear o Scroll no React - Sem a Necessidade de Bibliotecas Externas

##### Escrito · 14 de Jul, 2023 / Publicado · 10 de Out, 2023 · 4 min - Pietro Bondioli

Pode haver casos em que você deseja desativar o scroll na sua aplicação React, como quando uma janela modal está aberta, ou talvez quando uma interação específica da UI requer que a viewport esteja 'bloqueada'. Este artigo apresenta um hook simples, porém eficaz, que pode ser usado para bloquear o scroll em suas aplicações React sem a necessidade de qualquer biblioteca externa.

## O Hook `useScrollBlock`

Aqui está o código para o hook personalizado que estaremos explorando:

```tsx
import { useRef } from "react";

export const useScrollBlock = () => {
	const scroll = useRef(false);

	const blockScroll = () => {
		if (typeof document === "undefined") return;

		const html = document.documentElement;
		const { body } = document;

		if (!body?.style || scroll.current) return;

		const scrollBarWidth = window.innerWidth - html.clientWidth;
		const bodyPaddingRight =
			parseInt(
				window.getComputedStyle(body).getPropertyValue("padding-right")
			) || 0;

		html.style.position = "relative";
		body.style.position = "relative";
		html.style.overflow = "hidden";
		body.style.overflow = "hidden";
		body.style.paddingRight = `${bodyPaddingRight + scrollBarWidth}px`;

		scroll.current = true;
	};

	const allowScroll = () => {
		if (typeof document === "undefined") return;

		const html = document.documentElement;
		const { body } = document;

		if (!body?.style || !scroll.current) return;

		html.style.position = "";
		html.style.overflow = "";
		body.style.position = "";
		body.style.overflow = "";
		body.style.paddingRight = "";

		scroll.current = false;
	};

	return [blockScroll, allowScroll] as const;
};
```

O hook `useScrollBlock` usa o hook `useRef` para manter uma referência se o scroll está atualmente bloqueado (`scroll.current`). Ele exporta duas funções: `blockScroll` e `allowScroll`.

A função `blockScroll` bloqueia o scroll ajustando as propriedades CSS `position` e `overflow` dos elementos `html` e `body`, e o `padding-right` do `body`. Ele também compensa a largura da barra de rolagem para evitar deslocamentos horizontais indesejados quando a barra de rolagem é ocultada.

A função `allowScroll` simplesmente redefini as propriedades CSS que foram modificadas em `blockScroll` para seus estados iniciais, efetivamente reativando o scroll.

## Caso de Uso: Bloqueando o Scroll quando um Modal está Aberto

Um caso de uso comum seria quando você tem um modal que, quando aberto, deve impedir que o usuário faça scroll no conteúdo principal da página.

```jsx
import { useState, useEffect } from "react";
import { useScrollBlock } from "./useScrollBlock";

const MyComponent = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [blockScroll, allowScroll] = useScrollBlock();

	useEffect(() => {
		if (isModalOpen) {
			blockScroll();
		} else {
			allowScroll();
		}
	}, [isModalOpen, blockScroll, allowScroll]);

	return (
		<div>
			<button onClick={() => setIsModalOpen(true)}>Abrir Modal</button>
			{isModalOpen && <MyModal onClose={() => setIsModalOpen(false)} />}
		</div>
	);
};
```

No componente acima, usamos nosso hook `useScrollBlock` e o vinculamos ao estado do nosso modal. Sempre que o modal estiver aberto (`isModalOpen` for `true`), a função `blockScroll` é chamada, bloqueando o scroll da página. Quando o modal é fechado, `allowScroll` é chamada, reativando o scroll da página.

## Conclusão

Neste artigo, vimos como criar e usar um hook personalizado do React para controlar o scroll da página sem qualquer biblioteca externa. Isso proporciona uma maneira leve e flexível de gerenciar o scroll da página na sua aplicação React.

---

> _"Se não é certo, não faça; se não é verdade, não diga." — Marcus Aurelius_

---
