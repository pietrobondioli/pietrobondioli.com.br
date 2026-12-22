---
lang: "en"
translationKey: "clnk9k79j0000ky08em6io17f"
containerName: "How to Use a Hook to Lock Scrolling on React - No External Libraries Required"
slug: "how-to-lock-scrolling-on-react"
category: "How-to's"
title: "How to Use a Hook to Lock Scrolling on React - No External Libraries Required"
publishedAt: "2023-10-10T11:54:00Z"
lastModified: "2023-10-10T11:54:00Z"
authorName: "Pietro Bondioli"
excerpt: "In this article I'm going to show a simple hook that can be used to lock the scroll on react, without the necessity of installing an external lib."
imageUrl: "/assets/articles/10-how-to-lock-scrolling-on-react/cover-image.jpg"
imageAlt: "A security guard blocking the passage to a scrolling bar."
legacyClaps: 0
---

# How to Use a Hook to Lock Scrolling in React - No External Libraries Required

#### Written · Jul 14, 2023 / Published · Oct 10, 2023 · 4 min - Pietro Bondioli

There might be cases when you'd want to disable scrolling in your React application, such as when a modal window is open, or perhaps when a particular UI interaction requires the viewport to be 'locked'. This article present a simple, yet effective hook that can be used to lock scrolling in your React applications without the need of any external libraries.

## The `useScrollBlock` Hook

Here's the code for the custom hook we will be exploring:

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

The `useScrollBlock` hook uses the `useRef` hook to maintain a reference to whether scrolling is currently blocked (`scroll.current`). It exports two functions: `blockScroll` and `allowScroll`.

The `blockScroll` function blocks scrolling by adjusting the `position` and `overflow` CSS properties of the `html` and `body` elements, and the `padding-right` of the `body`. It also compensates for the width of the scrollbar to prevent unwanted horizontal shifts when the scrollbar is hidden.

The `allowScroll` function simply resets the CSS properties that were modified in `blockScroll` to their initial states, effectively re-enabling scrolling.

## Use Case: Blocking Scroll when a Modal is Open

A common use case for this would be when you have a modal that, when open, should prevent the user from scrolling the main page content.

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
			<button onClick={() => setIsModalOpen(true)}>Open Modal</button>
			{isModalOpen && <MyModal onClose={() => setIsModalOpen(false)} />}
		</div>
	);
};
```

In the component above, we use our `useScrollBlock` hook and bind it to the state of our modal. Whenever the modal is open (`isModalOpen` is `true`), the `blockScroll` function is called, locking the page scroll. When the modal is closed, `allowScroll` is called, enabling the page scroll again.

## Conclusion

In this article, we learned how to create and use a custom React hook to control page scrolling without any external libraries. This provides a lightweight and flexible way to manage page scrolling in your React application.

---

> _"If it is not right, do not do it, if it is not true, do not say it." — Marcus Aurelius_

---
