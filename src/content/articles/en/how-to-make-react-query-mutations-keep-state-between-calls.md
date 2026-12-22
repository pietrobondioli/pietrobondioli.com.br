---
lang: "en"
translationKey: "clneozi250003l208e4c8vyxa"
containerName: "How to make React Query mutations keep state between calls"
slug: "how-to-make-react-query-mutations-keep-state-between-calls"
category: "How-to's"
title: "How to make React Query mutations keep state between calls"
publishedAt: "2023-10-06T14:19:00Z"
lastModified: "2023-10-06T14:19:00Z"
authorName: "Pietro Bondioli"
excerpt: "If you have ever used React Query, you probably have already encountered the issue that mutations do not maintain state between calls, making it a challenging task to separate your mutations into different files or share states among components without using a state management library. In this article, I will show you how to make React Query mutations keep state between calls."
imageUrl: "/assets/articles/7-how-to-make-react-query-mutations-keep-state-between-calls/cover-image.jpg"
imageAlt: "The react query logo with some icons and arrows symbolizing a mutation being accessed by different components."
legacyClaps: 0
---

# How to make React Query mutations keep state between calls

#### Written · Jul 12, 2023 / Published · Oct 06, 2023 · 4 min - Pietro Bondioli

React Query has emerged as an indispensable tool for countless developers, aiding in the efficient management of asynchronous states in their React applications. It boasts a range of robust features, with mutations being a prominent one. These mutations empower us to execute and regulate server-side changes through POST, PATCH, DELETE, or PUT requests. Despite its prowess, React Query does present a hurdle that commonly stumps developers: the inability of mutations to preserve their state between calls.

Let's say you have a mutation that is called(mutated) on a children component, but the result data is important for the parent component too. Traditionally, you might try to solve this using state managers or passing states around, but this can add unnecessary complexity to your code. In this article, I'll show you a simpler alternative using a custom hook that keeps the state between mutation calls, making it accessible across different components.

## Understanding React Query Mutations

To start, let's quickly review what a React Query mutation is. Mutations in React Query are used for making server-side mutations (like creating, updating, or deleting data), keeping track of their loading, error, and success states, and even their results. In short, mutations handle the state of any changes you make to your server data.

Here's an example of a simple mutation using React Query:

```jsx
const mutation = useMutation((newTodo) => axios.post("/todos", newTodo), {
	onSuccess: () => {
		// Invalidate and refetch
		queryClient.invalidateQueries("todos");
	},
});
```

This mutation POSTs new to-do items to a server and then refetches the list of to-do items on success.

## The Challenge: Maintaining State Between Calls

The issue we're tackling is that the state of a mutation is usually only accessible in the component that initiated the mutation. That means, if you have different components needing to know the state of a mutation, they can't access it directly.

One common workaround is using a state management library, but this can be too heavy-handed for some scenarios. What if we could keep the state of our mutation within React Query itself?

## The Solution: A Custom Hook

To solve this, we can create a custom hook, `useCustomMutation`, which keeps track of the mutation state, allowing any component to access it. Let's break down how `useCustomMutation` works:

```tsx
export const useCustomMutation = <
	TData = unknown,
	TError = unknown,
	TVariables = unknown,
	TContext = unknown
>(
	mutationKey: MutationKey,
	mutationFn: MutationFunction<TData, TVariables>,
	options?: Omit<
		UseMutationOptions<TData, TError, TVariables, TContext>,
		"mutationKey" | "mutationFn"
	>
): UseMutationResult<TData, TError, TVariables, TContext> => {
	const query = useQuery<TData, TError>(
		["CustomMutation", mutationKey],
		async () => await Promise.resolve(false as unknown as TData),
		{ retry: false, cacheTime: Infinity, staleTime: Infinity }
	);
	const queryVariables = useQuery<TVariables, TError>(
		["CustomMutationVariables", mutationKey],
		async () => await Promise.resolve(false as unknown as TVariables),
		{ retry: false, cacheTime: Infinity, staleTime: Infinity }
	);
	const queryError = useQuery<TError, TData>(
		["CustomMutationError", mutationKey],
		async () => await Promise.resolve(false as unknown as TError),
		{ retry: false, cacheTime: Infinity, staleTime: Infinity }
	);
	const querySuccess = useQuery<boolean, TError>(
		["CustomMutationSuccess", mutationKey],
		async () => await Promise.resolve(false),
		{ retry: false, cacheTime: Infinity, staleTime: Infinity }
	);

	const mutation = useMutation<TData, TError, TVariables, TContext>(
		mutationKey,
		async (...params) => {
			queryClient.setQueryData(["CustomMutationError", mutationKey], null);
			queryClient.setQueryData(
				["CustomMutationVariables", mutationKey],
				...params
			);
			queryClient.setQueryData(["CustomMutationSuccess", mutationKey], false);

			return await mutationFn(...params);
		},
		{
			...options,
			onSuccess: (data, variables, context) => {
				queryClient.setQueryData(["CustomMutation", mutationKey], data);
				queryClient.setQueryData(["CustomMutationSuccess", mutationKey], true);
				if (options?.onSuccess) options.onSuccess(data, variables, context);
			},
			onError: (err, variables, context) => {
				queryClient.setQueryData(["CustomMutationError", mutationKey], err);
				queryClient.setQueryData(["CustomMutationSuccess", mutationKey], false);
				if (options?.onError) options.onError(err, variables, context);
			},
		}
	);
	const isLoading = useIsMutating(mutationKey);

	const reset = () => {
		queryClient.setQueryData(["CustomMutation", mutationKey], null);
		queryClient.setQueryData(["CustomMutationVariables", mutationKey], null);
		queryClient.setQueryData(["CustomMutationError", mutationKey], null);
		mutation.reset();
	};

	return {
		...mutation,
		data: query.data,
		isLoading: !!isLoading,
		error: queryError.data,
		isError: !!queryError.data,
		isSuccess: querySuccess.data,
		variables: queryVariables.data,
		reset,
	} as UseMutationResult<TData, TError, TVariables, TContext>;
};
```

This custom hook allows us to trigger the mutation from any component and then access its state in any other component, as long as we have access to the same `mutationKey`.

## Implementing `useCustomMutation`

You can use `useCustomMutation` in your components just like you would `useMutation`, but with the added benefit of being able to access the mutation's state from anywhere else in your application.

Here's an example of how you can use it:

In `queries.ts`:

```jsx
const useMyMutation = () => {
	return useCustomMutation(["mutation", id], async (id: string) => {
		const { data } = await api.post("/api/mutation", { id });
		return data;
	});
};
```

In `component.tsx`:

```jsx
const mutation = queries.useMyMutation();

return (
	<div>
		<button onClick={() => mutation.mutate("id")}>Click me</button>
		{mutation.isLoading && <p>Loading...</p>}
		{mutation.isSuccess && <p>Success!</p>}
		{mutation.isError && <p>Error!</p>}
	</div>
);
```

In `component2.tsx`:

```jsx
const mutation = queries.useMyMutation();

return (
	<div>
		{mutation.isLoading && <p>Loading...</p>}
		{mutation.isSuccess && <p>Success!</p>}
		{mutation.isError && <p>Error!</p>}
	</div>
);
```

As you can see, both `component.tsx` and `component2.tsx` can access the state of the same mutation, despite not being in the same component tree.

## Conclusion

React Query offers a powerful way to manage your server state, and with a bit of customization, it can handle even more complex scenarios. This `useCustomMutation` hook provides an alternative solution when a state management library would be too complex and you only care about the mutation result data. It offers a way to share a mutation's state across different components, making your code cleaner and more maintainable.

Remember, it's not a one-size-fits-all solution, but it's an excellent tool to have in your React toolkit when you face a scenario that requires sharing a mutation's state among various components. As always, balance the needs of your specific use case with the complexity that different solutions bring to determine the best approach.

---

> _"We begin to lose our hesitation to do immoral things when we lose our hesitation to speak of them." — Musonius Rufus_

---
