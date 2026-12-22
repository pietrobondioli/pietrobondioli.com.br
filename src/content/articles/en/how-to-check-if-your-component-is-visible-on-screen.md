---
lang: "en"
translationKey: "clnntzvf20002l808lvrrxs3z"
containerName: "How to Check if Your Component is Visible on Screen - Without Libraries"
slug: "how-to-check-if-your-component-is-visible-on-screen"
category: "How-to's"
title: "How to Check if Your Component is Visible on Screen - Without Libraries"
publishedAt: "2023-10-12T23:49:00Z"
lastModified: "2023-10-12T23:49:00Z"
authorName: "Pietro Bondioli"
excerpt: "In this article, I will show you how to check if your component is visible on screen in your React application - without the need to install any external library."
imageUrl: "/assets/articles/15-how-to-check-if-your-component-is-visible-on-screen/cover-image.png"
imageAlt: "A shy little face hidden in the middle of the website saying 'They don't know I'm here,' while a detective is searching for it with a magnifying glass."
legacyClaps: 0
---

# How to Verify if Your Component is Visible on Screen - without Libraries

#### Written · Jul 16, 2023 / Published · Oct 12, 2023 · 4 min - Pietro Bondioli

In a recent project, I had to create a carousel from scratch in React - a task that, although fun, presented some challenges. One of these challenges was to prevent the carousel animation from running when it was not visible on the user's screen. This was causing a poor user experience, as the animation caused the browser to automatically scroll to the carousel. So, I solved the problem using a custom hook: `useIsVisible`.

## The `useIsVisible` Hook

The functionality that the hook provides is useful not only to solve my specific problem with the carousel but also for any situation where you need to know whether a component is visible on the screen or not. For example, it can be handy for lazy loading content, improving performance and user experience. For this, we use the Intersection Observer API.

The hook is defined as follows:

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

## How to use the `useIsVisible` Hook

Now that you are familiar with the `useIsVisible` hook, let's see how to use it in a concrete example. We'll create a lazy loading feature for images.

```jsx
import { useRef } from "react";
import { useIsVisible } from "./useIsVisible";

const LazyImageComponent = () => {
	const ref = useRef(null);
	const isVisible = useIsVisible(ref);

	return <div ref={ref}>{isVisible && <img src="..." alt="..." />}</div>;
};
```

In this example, the image will only be loaded and rendered when the div containing it enters the viewport, improving the performance of the application. It's worth mentioning that this is a simplified example and that there are other ways, probably more robust, to implement lazy loading content.

## Conclusion

The `useIsVisible` hook is a powerful tool for controlling the behavior of your components in relation to their visibility on the screen. It was the perfect solution for the problem with my carousel and may be the answer to many other similar challenges. I hope this article helped or inspired you in some way.

---

> _"Nothing happens to any man that he is not formed by nature to bear." — Marcus Aurelius_

---
