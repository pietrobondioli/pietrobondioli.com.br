---
lang: "en"
translationKey: "clnazwa6o0000mj08f0z23rpj"
containerName: "How to Add Delay to React Query Mutations and Queries - and Why You Would Do That"
slug: "how-to-delay-react-query-mutations-and-queries"
category: "How-to's"
title: "How to Add Delay to React Query Mutations and Queries - and Why You Would Do That"
publishedAt: "2023-10-05T00:13:00Z"
lastModified: "2023-10-05T00:13:00Z"
authorName: "Pietro Bondioli"
excerpt: "In this article, I will show you how to add delay to the mutations and queries of React Query, and why you should do that."
imageUrl: "/assets/articles/6-how-to-delay-react-query-mutations-and-queries/cover-image.jpg"
imageAlt: "The react query logo with a beach behind it. On the sides, there are two hands on each side (The Creation of Adam) touching a loading spinner."
legacyClaps: 0
---

# How to Add Delay to React Query Mutations and Queries - and Why You Should Do That

#### Written - Jul 10, 2023 · Published - Oct 04, 2023 · 4 min - Pietro Bondioli

In this article, we'll delve into how we can introduce a delay in the execution of mutations and queries using React Query. By applying this technique, you will improve the user experience on your application by ensuring that loading animations are displayed consistently, eliminating content flickering, and providing a smoother overall interaction.

## What is React Query?

React Query is a powerful, flexible library for fetching, caching, synchronizing and updating asynchronous data in your React applications. React Query provides a multitude of hooks to manage your data, two of which are `useQuery` and `useMutation`. `useQuery` is used to fetch data, and `useMutation` is used to create, update, or delete data.

## How Can We Add Delay?

To introduce a delay in the execution of queries and mutations, we can make use of two custom hooks, `useDelayedQuery` and `useDelayedMutation`, both of which utilize a helper function called `createDelayedFunction`.

Let's explore each one of these components in detail.

### The `useDelayedQuery` Hook

This hook accepts a query key, a query function, and an options object as parameters. The options object has an additional property, `delay`, which defaults to 400ms. This delay represents the minimum amount of time that the query will take to execute, which can help avoid UI flickering.

Here's what the TypeScript implementation looks like:

```ts
import {
	QueryFunction,
	QueryKey,
	useQuery,
	UseQueryOptions,
	UseQueryResult,
} from "@tanstack/react-query";

import { createDelayedFunction } from "/path/to/createDelayedFunction";

export const useDelayedQuery = <T, Error = unknown>(
	queryKey: QueryKey,
	queryFn: QueryFunction<T, QueryKey>,
	options?: UseQueryOptions<T, Error, T, QueryKey> & { delay?: number }
): UseQueryResult<T, Error> => {
	const delayedFn = createDelayedFunction(queryFn, options?.delay ?? 400);

	return useQuery(queryKey, delayedFn, options);
};
```

And here's the raw JavaScript equivalent:

```js
import { useQuery } from "@tanstack/react-query";

import { createDelayedFunction } from "/path/to/createDelayedFunction";

export const useDelayedQuery = (queryKey, queryFn, options = {}) => {
	const delayedFn = createDelayedFunction(queryFn, options.delay || 400);

	return useQuery(queryKey, delayedFn, options);
};
```

### The `useDelayedMutation` Hook

The `useDelayedMutation` hook is similar to `useDelayedQuery`, but is used for mutations. It also accepts a `delay` parameter to control the minimum execution time of the mutation.

The TypeScript implementation:

```ts
import {
	MutationFunction,
	MutationKey,
	useMutation,
	UseMutationOptions,
	UseMutationResult,
} from "@tanstack/react-query";

import { createDelayedFunction } from "/path/to/createDelayedFunction";

export const useDelayedMutation = <
	TData = unknown,
	TError = unknown,
	TVariables = void,
	TContext = unknown
>(
	mutationKey: MutationKey,
	mutationFn: MutationFunction<TData, TVariables>,
	options?: UseMutationOptions<TData, TError, TVariables, TContext> & {
		delay?: number;
	}
): UseMutationResult<TData, TError, TVariables, TContext> => {
	const delayedFn = createDelayedFunction(mutationFn, options?.delay ?? 400);

	return useMutation(mutationKey, delayedFn, options);
};
```

And the raw JavaScript equivalent:

```js
import { useMutation } from "@tanstack/react-query";

import { createDelayedFunction } from "/path/to/createDelayedFunction";

export const useDelayedMutation = (mutationKey, mutationFn, options = {}) => {
	const delayedFn = createDelayedFunction(mutationFn, options.delay || 400);

	return useMutation(mutationKey, delayedFn, options);
};
```

### The `createDelayedFunction` Helper

This helper function is the heart of our delay mechanism. It creates a new function that delays the execution of a given function by a certain amount of time.

Here's the TypeScript implementation:

```ts
public createDelayedFunction<TArgs extends any[], TReturn>(
    fn: (...args: TArgs) => Promise<TReturn> | TReturn,
    delay = 400
): DelayedFunction<TArgs, TReturn> {
    return async (...args: TArgs) => {
        const start = Date.now();
        const result = await fn(...args);
        const end = Date.now();

        const elapsedTime = end - start;

        if (elapsedTime < delay) {
            const remainingTime = delay - elapsedTime;
            await new Promise(resolve => setTimeout(resolve, remainingTime));
        }

        return result;
    };
}
```

And the raw JavaScript equivalent:

```js
function createDelayedFunction(fn, delay = 400) {
	return async (...args) => {
		const start = Date.now();
		const result = await fn(...args);
		const end = Date.now();

		const elapsedTime = end - start;

		if (elapsedTime < delay) {
			const remainingTime = delay - elapsedTime;
			await new Promise((resolve) => setTimeout(resolve, remainingTime));
		}

		return result;
	};
}
```

## Implementation Example

Let's consider a real-world example where we fetch a list of users from an API. With our `useDelayedQuery` hook, we can ensure that the loading animation is displayed for at least 400ms, which can help avoid flickering in the UI.

```ts
import { useDelayedQuery } from "./useDelayedQuery";
import axios from "axios";

const getUsers = async () => {
	const response = await axios.get(
		"https://jsonplaceholder.typicode.com/users"
	);
	return response.data;
};

const UsersComponent = () => {
	const { data, isLoading } = useDelayedQuery(["getUsers"], getUsers);

	if (isLoading) {
		return <div>Loading...</div>;
	}

	return (
		<ul>
			{data.map((user) => (
				<li key={user.id}>{user.name}</li>
			))}
		</ul>
	);
};
```

## Why would You Do That?

Introducing a delay in the execution of mutations and queries can significantly improve the user experience. By ensuring a minimum loading time, we prevent a situation where the loading animation rapidly flickers on and off, which can be jarring to the user. Instead, we provide a smoother, more predictable user interaction.

Moreover, by controlling the execution time, we can ensure that users always sees some form of feedback, such as a loading spinner, even when the data loads quickly. This gives the users a better sense of what's happening in the application and makes it feel more responsive.

## Conclusion

In this article, we explored how to add a delay to React Query's mutations and queries, ensuring a smoother user experience. We examined the `useDelayedQuery` and `useDelayedMutation` hooks, as well as the `createDelayedFunction` helper function, and demonstrated how to implement them in a practical example. Remember, user experience is paramount, and these techniques can greatly enhance the perceived responsiveness of your application.

---

> _"How long are you going to wait before you demand the best for yourself?" — Epictetus_

---
