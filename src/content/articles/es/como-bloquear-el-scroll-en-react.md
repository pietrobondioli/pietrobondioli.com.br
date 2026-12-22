---
lang: "es"
translationKey: "clnk9k79j0000ky08em6io17f"
containerName: "How to Use a Hook to Lock Scrolling on React - No External Libraries Required"
slug: "como-bloquear-el-scroll-en-react"
category: "How-to's"
title: "Cómo Usar un Hook para Bloquear el Scroll en React - Sin la Necesidad de Bibliotecas Externas"
publishedAt: "2023-10-10T11:55:00Z"
lastModified: "2023-10-10T11:55:00Z"
authorName: "Pietro Bondioli"
excerpt: "En este artículo presentaré un simple hook que se puede usar para bloquear el scroll en React, sin la necesidad de instalar ninguna librería externa."
imageUrl: "/assets/articles/10-how-to-lock-scrolling-on-react/cover-image.jpg"
imageAlt: "Un guardia de seguridad bloqueando el paso a una barra deslizante."
legacyClaps: 0
---

# Cómo Usar un Hook para Bloquear el Scroll en React - Sin la Necesidad de Bibliotecas Externas

##### Escrito · 14 de Jul, 2023 / Publicado · 10 de Oct, 2023 · 4 min - Pietro Bondioli

Puede haber casos en los que quieras desactivar el scroll en tu aplicación React, como cuando una ventana modal está abierta, o tal vez cuando una interacción específica de la UI requiere que el viewport esté 'bloqueado'. Este artículo presenta un hook simple, pero eficaz, que se puede usar para bloquear el scroll en tus aplicaciones React sin la necesidad de ninguna biblioteca externa.

## El Hook `useScrollBlock`

Aquí está el código para el hook personalizado que estaremos explorando:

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

El hook `useScrollBlock` utiliza el hook `useRef` para mantener una referencia si el scroll está actualmente bloqueado (`scroll.current`). Exporta dos funciones: `blockScroll` y `allowScroll`.

La función `blockScroll` bloquea el scroll ajustando las propiedades CSS `position` y `overflow` de los elementos `html` y `body`, y el `padding-right` del `body`. También compensa el ancho de la barra de desplazamiento para evitar desplazamientos horizontales indeseados cuando la barra de desplazamiento se oculta.

La función `allowScroll` simplemente restablece las propiedades CSS que fueron modificadas en `blockScroll` a sus estados iniciales, reactivando efectivamente el scroll.

## Caso de Uso: Bloqueando el Scroll cuando un Modal está Abierto

Un caso de uso común sería cuando tienes un modal que, cuando se abre, debe impedir que el usuario haga scroll en el contenido principal de la página.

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

En el componente de arriba, usamos nuestro hook `useScrollBlock` y lo vinculamos al estado de nuestro modal. Siempre que el modal esté abierto (`isModalOpen` sea `true`), se llama a la función `blockScroll`, bloqueando el scroll de la página. Cuando el modal se cierra, se llama a `allowScroll`, reactivando el scroll de la página.

## Conclusión

En este artículo, vimos cómo crear y usar un hook personalizado de React para controlar el scroll de la página sin ninguna biblioteca externa. Esto proporciona una forma ligera y flexible de gestionar el scroll de la página en tu aplicación React.

---

> _"Si no es correcto, no lo hagas; si no es verdad, no lo digas." — Marcus Aurelius_

---
