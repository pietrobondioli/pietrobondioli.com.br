---
lang: "en"
translationKey: "clnnugbsm000qla08vrbqxvv7"
containerName: "How to use \"debounce\" in searches on React - and why it's useful"
slug: "how-to-debounce-searchs-on-react"
category: "How-to's"
title: "How to use \"debounce\" in searches on React - and why it's useful"
publishedAt: "2023-10-13T00:02:00Z"
lastModified: "2023-10-13T00:02:00Z"
authorName: "Pietro Bondioli"
excerpt: "In this article, I will show how to use the \"debounce\" technique in searches on React, and how this can be a game-changer in terms of server optimization and user experience."
imageUrl: "/assets/articles/17-how-to-debounce-searchs-on-react/cover-image.png"
imageAlt: "An image split in the middle, on the left side is a user with a happy appearance clicking on a search button, on the right is a server on fire (representing the overloaded server) and a developer with a look of despair."
legacyClaps: 0
---

# How to use "debounce" in searches on React - and why it's useful

#### Written · Jul 18, 2023 / Published · Oct 12, 2023 · 4 min - Pietro Bondioli

In this article, I will delve into how you can implement the "debounce" technique in searches on React, and why doing so can be a game-changer in terms of server optimization and user experience. First, let's explain what debounce is.

## What is Debounce?

Debounce, in the context of programming, is a technique that you can use to limit the rate at which a function executes. It is incredibly useful in situations where you want to wait for the user to stop typing to perform an action - in our case, the action is a search function.

Let's take a look at a real-world example to better illustrate this. Suppose you have a search bar in your React application. As the user types their search query, your app immediately starts filtering results for each letter typed. This means that if a user types "react", your search function will trigger five times ("r", "re", "rea", "reac", "react"). If the function involves a server-side operation, such as fetching results from a database, you are making five requests to the server instead of one.

Not only does this unnecessarily burden your server (imagine hundreds of users doing this simultaneously), but it also negatively impacts your user experience. The interface would constantly flicker as it tries to keep up with the rapidly changing data.

Enter the debounce technique.

## The useDebounce Hook

Here's a simple and powerful hook that you can use to debounce any value:

```jsx
import { useEffect, useState } from "react";

export const useDebounce = <T>(value: T, delay: number) => {
	const [debouncedValue, setDebouncedValue] = useState(value);

	useEffect(() => {
		const handler = setTimeout(() => {
			setDebouncedValue(value);
		}, delay);

		return () => {
			clearTimeout(handler);
		};
	}, [value, delay]);

	return debouncedValue;
};
```

The `useDebounce` hook takes in a value and a delay. It returns a debounced value that updates only after the delay period has passed without the original value changing.

When the value or delay changes, the `useEffect` hook is triggered. A timer is set to update the debounced value after the delay. If the original value changes before the delay has passed, the timer is cleared, and a new one is set. This prevents the debounced value from updating until the user has stopped typing for a specified delay period.

## Implementation Example

To put this into practice, let's look at how to apply this in a search input:

```jsx
import { useEffect, useState } from "react";
import { useDebounce } from "./useDebounce";

const SearchBar = () => {
	const [inputValue, setInputValue] = useState("");
	const debouncedSearchTerm = useDebounce(inputValue, 500);

	useEffect(
		() => {
			if (debouncedSearchTerm) {
				// Perform your search here with debouncedSearchTerm
			}
		},
		[debouncedSearchTerm] // Only call effect if debounced search term changes
	);

	return (
		<input
			type="text"
			placeholder="Search..."
			onChange={(e) => setInputValue(e.target.value)}
		/>
	);
};
```

In this code, we debounce the `inputValue` with a delay of 500ms, and then use this `debouncedSearchTerm` to perform the search. This means the search function won't execute until 500ms have passed since the user stopped typing, significantly reducing the number of function calls and potential server requests.

## Why is it useful?

Now that we understand the concept and how to implement it, let's discuss the advantages in detail.

### Prevent multiple unnecessary requests to the backend

As we saw in our earlier example, without debouncing, typing a search term could cause multiple server requests. By using debouncing, we ensure that we only send a request after the user has stopped typing, reducing the number of requests.

### Improve user experience

The debounce technique helps prevent interface flickering because of rapidly changing data. This is particularly useful for operations that require server communication and have noticeable lag.

The importance of this feature is highlighted by the [study from Aalto University and University of Cambridge](https://userinterfaces.aalto.fi/136Mkeystrokes/resources/chi-18-analysis.pdf) which found that typing speeds vary greatly among individuals, with an average speed of 52 words per minute and an average keystroke interval (IKI) of around 116 ms. Given this data, it is evident that without debouncing, a live search feature could potentially trigger a search request for every keystroke, which can lead to a suboptimal user experience and potential server strain.

## Conclusion

In conclusion, employing the debounce technique in your React applications can greatly enhance both the user experience and server performance. It's a simple, effective tool that all React developers should keep in their toolkit.

---

> _"Let your desires be ruled by reason." — Cicero_

---
