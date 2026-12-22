---
lang: "pt"
translationKey: "clnntzvf20002l808lvrrxs3z"
containerName: "How to Check if Your Component is Visible on Screen - Without Libraries"
slug: "como-verificar-se-o-seu-componente-esta-visivel-na-tela"
category: "How-to's"
title: "Como verificar se seu componente está visível na tela - sem bibliotecas"
publishedAt: "2023-10-12T23:52:00Z"
lastModified: "2023-10-12T23:52:00Z"
authorName: "Pietro Bondioli"
excerpt: "Neste artigo, vou mostrar como verificar se seu componente está visível na tela em sua aplicação React - sem a necessidade de instalar nenhuma lib externa."
imageUrl: "/assets/articles/15-how-to-check-if-your-component-is-visible-on-screen/cover-image.png"
imageAlt: "Uma carinha envergonhada escondida no meio do website e falando 'They don't know I'm here', enquanto um detetive está procurando por ela com uma lupa"
legacyClaps: 0
---

# Como verificar se seu componente está visível na tela - sem bibliotecas

##### Escrito · 16 de Jul, 2023 / Publicado · 12 de Oct, 2023 · 4 min - Pietro Bondioli

Em um projeto recente, tive que criar um carrossel do zero em react - uma tarefa que, apesar de divertida, apresentou alguns desafios. Um desses desafios era evitar que a animação do carrossel fosse executada quando não estava visível na tela do usuário. Isso estava causando uma experiência ruim para o usuário, pois a animação fazia o navegador rolar para o carrossel automaticamente. Então, eu resolvi o problema usando um hook personalizado: `useIsVisible`.

## O Hook `useIsVisible`

A funcionalidade que o hook provê é útil não apenas para resolver o meu problema específico com o carrossel, mas também para qualquer situação onde você precisa saber se um componente está ou não visível na tela. Por exemplo, ele pode ser útil para o lazy loading de conteúdo, como imagens ou vídeos, melhorando a performance e a experiência do usuário. Para isso, utilizamos a API Intersection Observer.

O hook é definido da seguinte forma:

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

## Como usar o hook `useIsVisible`

Agora que você já conhece o hook `useIsVisible`, vejamos como usá-lo em um exemplo concreto. Vamos criar uma funcionalidade de lazy loading para imagens.

```jsx
import { useRef } from "react";
import { useIsVisible } from "./useIsVisible";

const LazyImageComponent = () => {
	const ref = useRef(null);
	const isVisible = useIsVisible(ref);

	return <div ref={ref}>{isVisible && <img src="..." alt="..." />}</div>;
};
```

Neste exemplo, a imagem só será carregada e renderizada quando o div que a contém entrar na viewport, melhorando a performance da aplicação. Vale ressaltar que este é um exemplo simplificado e que existem outras maneiras, provavelmente mais robustas, para implementar lazy loading de conteúdo.

## Conclusão

O hook `useIsVisible` é uma ferramenta poderosa para controlar o comportamento de seus componentes em relação à sua visibilidade na tela. Foi a solução perfeita para o problema do meu carrossel e pode ser a resposta para muitos outros desafios semelhantes. Espero ter te ajudado ou inspirado de algum modo com este artigo.

---

> _"Coisa alguma acontece a um homem que não seja, por natureza, capaz de suportar." — Marco Aurélio_

---
