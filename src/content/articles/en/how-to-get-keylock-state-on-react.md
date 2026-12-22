---
lang: "en"
translationKey: "clnnti1ej0000la080msmly3r"
containerName: "How to Get the State of 'Lock Keys' (Caps Lock, Num Lock, Scroll Lock) in React"
slug: "how-to-get-keylock-state-on-react"
category: "How-to's"
title: "How to Get the State of 'Lock Keys' (Caps Lock, Num Lock, Scroll Lock) in React"
publishedAt: "2023-10-12T23:35:00Z"
lastModified: "2023-10-12T23:35:00Z"
authorName: "Pietro Bondioli"
excerpt: "In this article, I will show how to get the state of the 'Lock Keys' (Caps Lock, Num Lock, Scroll Lock) in React - without the need to install any external library."
imageUrl: "/assets/articles/12-how-to-get-keylock-state-on-react/cover-image.png"
imageAlt: "The React logo with a suspicious face looking at the lock keys (Caps Lock, Num Lock, Scroll Lock)."
legacyClaps: 0
---

# How to Get the State of 'Lock Keys' (Caps Lock, Num Lock, Scroll Lock) in React

#### Written · Jul 15, 2023 / Published · Oct 12, 2023 · 4 min - Pietro Bondioli

In React, there may be times when you need to know the state of certain lock keys, such as Caps Lock, Num Lock, or Scroll Lock. This information can be useful for displaying notifications or providing visual cues to users. In this article, I will demonstrate how to get the state of these lock keys in React without the need for any external libraries.

## The `useKeyLock` Hook

To accomplish this task, we can create a custom React hook called `useKeyLock`. This hook will listen for the `keydown` event on the window and update the state based on the status of the target lock key. Here's the implementation of the `useKeyLock` hook:

```js
import { useEffect, useState } from "react";

type KeyLock = "CapsLock" | "NumLock" | "ScrollLock";

export const useKeyLock = (targetKey: KeyLock) => {
	const [isKeyLocked, setIsKeyLocked] = useState(false);

	const checkKeyState = (event: KeyboardEvent) => {
		if (event.key !== targetKey) {
			setIsKeyLocked(event.getModifierState(targetKey));
			return;
		}

		setIsKeyLocked(!event.getModifierState(targetKey));
	};

	useEffect(() => {
		window.addEventListener("keydown", checkKeyState);

		return () => {
			window.removeEventListener("keydown", checkKeyState);
		};
	}, [targetKey]);

	return isKeyLocked;
};
```

The `useKeyLock` hook takes a `targetKey` parameter, which specifies the lock key we want to monitor. It returns a boolean value indicating whether the lock key is currently active or not.

## Usage Example

Now let's see an example of how to use the `useKeyLock` hook in a React component:

```js
import React from "react";
import { useKeyLock } from "./useKeyLock";

const LockKeyStatus = () => {
	const capsLock = useKeyLock("CapsLock");
	const numLock = useKeyLock("NumLock");
	const scrollLock = useKeyLock("ScrollLock");

	return (
		<div>
			<p>Caps Lock: {capsLock ? "On" : "Off"}</p>
			<p>Num Lock: {numLock ? "On" : "Off"}</p>
			<p>Scroll Lock: {scrollLock ? "On" : "Off"}</p>
		</div>
	);
};

export default LockKeyStatus;
```

In this example, we import the `useKeyLock` hook and use it to get the state of three lock keys: Caps Lock, Num Lock, and Scroll Lock. We then display the current state of each lock key in the component.

## Understanding the Uses of the `useKeyLock` Hook

The `useKeyLock` hook can be useful in various scenarios. Here are a few examples:

1. **Visual Indication**: You can use the lock key state to provide visual cues to the user. For instance, you could display an icon or change the styling of a component when a lock key is active.

2. **Notification**: If a lock key is active, you may want to show a notification to the user. This can be particularly useful when entering sensitive information, such as passwords, where the state of the Caps Lock key can affect the input.

3. **Form Validation**: Lock key states can be used for form validation. For example, you can display an error message if the Caps Lock key is active while the user is entering a password.

4. **Accessibility**: The lock key state can contribute to improving accessibility. You can provide audible or visual feedback to users who rely on assistive technologies when a lock key is enabled.

By leveraging the `useKeyLock` hook, you can easily incorporate these functionalities into your React applications.

## Conclusion

In this article, we explored how to get the state of lock keys (Caps Lock, Num Lock, Scroll Lock) in React. We created a custom hook called `useKeyLock` that allows us to monitor the status of these lock keys in a React component. We also discussed various use cases where this functionality can be beneficial, such as providing visual cues, notifications, and improving accessibility. By leveraging this hook, you can enhance the user experience and add valuable features to your React applications.

---

> _"Think of your many years of procrastination; how the gods have repeatedly granted you further periods of grace, of which you have taken no advantage. It is time now to realise the nature of the universe to which you belong, and of that controlling Power whose offspring you are; and to understand that your time has a limit set to it. Use it, then, to advance your enlightenment; or it will be gone, and never in your power again." — Marcus Aurelius_

---
