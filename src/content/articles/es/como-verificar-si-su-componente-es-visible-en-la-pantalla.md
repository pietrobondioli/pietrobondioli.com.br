---
lang: "es"
translationKey: "clnntzvf20002l808lvrrxs3z"
containerName: "How to Check if Your Component is Visible on Screen - Without Libraries"
slug: "como-verificar-si-su-componente-es-visible-en-la-pantalla"
category: "How-to's"
title: "Cómo verificar si su componente es visible en la pantalla - sin bibliotecas"
publishedAt: "2023-10-12T23:50:00Z"
lastModified: "2023-10-12T23:50:00Z"
authorName: "Pietro Bondioli"
excerpt: "En este artículo, te mostraré cómo verificar si tu componente es visible en la pantalla en tu aplicación React - sin la necesidad de instalar ninguna librería externa."
imageUrl: "/assets/articles/15-how-to-check-if-your-component-is-visible-on-screen/cover-image.png"
imageAlt: "Una carita tímida escondida en medio del sitio web diciendo 'No saben que estoy aquí', mientras un detective la busca con una lupa."
legacyClaps: 0
---

# Cómo verificar si su componente es visible en la pantalla - sin bibliotecas

##### Escrito · 16 de Jul, 2023 / Publicado · 12 de Oct, 2023 · 4 min - Pietro Bondioli

En un proyecto reciente, tuve que crear un carrusel desde cero en React - una tarea que, aunque divertida, presentó algunos desafíos. Uno de estos desafíos era evitar que la animación del carrusel se ejecutara cuando no estaba visible en la pantalla del usuario. Esto estaba causando una mala experiencia para el usuario, ya que la animación hacía que el navegador se desplazara automáticamente hasta el carrusel. Por lo tanto, resolví el problema utilizando un hook personalizado: `useIsVisible`.

## El Hook `useIsVisible`

La funcionalidad que provee este hook es útil no solo para resolver mi problema específico con el carrusel, sino también para cualquier situación en la que necesites saber si un componente está o no visible en la pantalla. Por ejemplo, puede ser útil para la carga diferida (lazy loading) de contenido, como imágenes o videos, mejorando el rendimiento y la experiencia del usuario. Para ello, utilizamos la API Intersection Observer.

El hook se define de la siguiente manera:

```jsx
export const useIsVisible = (ref: React.RefObject<HTMLElement>) => {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				setIsVisible(entry.isIntersecting);
			},
			{
				root: null,
				rootMargin: "0px",
				threshold: 0.1,
			}
		);

		if (ref.current) {
			observer.observe(ref.current);
		}

		return () => {
			if (ref.current) {
				observer.unobserve(ref.current);
			}
		};
	}, [ref]);

	return isVisible;
};
```

## Cómo usar el hook `useIsVisible`

Ahora que ya conoces el hook `useIsVisible`, veamos cómo usarlo en un ejemplo concreto. Vamos a crear una funcionalidad de carga diferida (lazy loading) para imágenes.

```jsx
import { useRef } from "react";
import { useIsVisible } from "./useIsVisible";

const LazyImageComponent = () => {
	const ref = useRef(null);
	const isVisible = useIsVisible(ref);

	return <div ref={ref}>{isVisible && <img src="..." alt="..." />}</div>;
};
```

En este ejemplo, la imagen solo se cargará y renderizará cuando el div que la contiene entre en el viewport, mejorando el rendimiento de la aplicación. Es importante mencionar que este es un ejemplo simplificado y que existen otras formas, probablemente más robustas, de implementar la carga diferida de contenido.

## Conclusión

El hook `useIsVisible` es una herramienta poderosa para controlar el comportamiento de tus componentes en relación a su visibilidad en la pantalla. Fue la solución perfecta para el problema de mi carrusel y puede ser la respuesta para muchos otros desafíos similares. Espero haberte ayudado o inspirado de alguna manera con este artículo.

---

> _"Nada le sucede a un hombre que no sea, por naturaleza, capaz de soportar." — Marco Aurelio_

---
