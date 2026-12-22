---
lang: "es"
translationKey: "clneozi250003l208e4c8vyxa"
containerName: "How to make React Query mutations keep state between calls"
slug: "como-hacer-mutations-de-react-query-mantener-estado-entre-llamadas"
category: "How-to's"
title: "Cómo hacer que las mutations de React Query mantengan el estado entre llamadas"
publishedAt: "2023-10-06T14:17:00Z"
lastModified: "2023-10-06T14:17:00Z"
authorName: "Pietro Bondioli"
excerpt: "Si ya has usado React Query, probablemente te has encontrado con el problema de que las mutations no mantienen su estado entre llamadas, lo que hace que sea un desafío separar tus mutations en diferentes archivos o compartir estados entre componentes sin el uso de una biblioteca de administración de estado. En este artículo, mostraré cómo hacer que las mutations de React Query mantengan su estado entre llamadas."
imageUrl: "/assets/articles/7-how-to-make-react-query-mutations-keep-state-between-calls/cover-image.jpg"
imageAlt: "El logo de react query, junto con algunos iconos y flechas simbolizando una mutation siendo accedida por diferentes componentes."
legacyClaps: 1
---

# Cómo hacer que las mutations de React Query mantengan el estado entre llamadas

##### Escrito · 12 de Jul, 2023 / Publicado · 06 de Oct, 2023 · 4 min - Pietro Bondioli

React Query se ha mostrado como una herramienta indispensable para innumerables desarrolladores, ayudando en la gestión eficiente de estados asíncronos en sus aplicaciones React. Tiene una gama de características robustas, siendo las mutations una de las más notables. Estas mutations nos permiten ejecutar y regular cambios en el lado del servidor a través de solicitudes POST, PATCH, DELETE o PUT. A pesar de su habilidad, React Query presenta un obstáculo que a menudo confunde a los desarrolladores: la incapacidad de las mutations para preservar su estado entre llamadas.

Supongamos que tienes una mutation que es llamada (mutada) en un componente hijo, pero los datos resultantes son importantes para el componente padre también. Tradicionalmente, podrías intentar resolver esto utilizando gestores de estado o pasando estados alrededor, pero esto puede añadir complejidad innecesaria a tu código. En este artículo, mostraré una alternativa más sencilla usando un hook personalizado que mantiene el estado entre llamadas de mutation, haciéndolo accesible entre diferentes componentes.

## Entendiendo las mutations de React Query

Para empezar, vamos a repasar rápidamente lo que es una mutation de React Query. Las mutations en React Query se utilizan para hacer mutations en el lado del servidor (como crear, actualizar o eliminar datos), manteniendo el control de sus estados de carga, error, éxito e incluso sus resultados. En resumen, las mutations manejan el estado de cualquier cambio que hagas en tus datos del servidor.

## El Desafío: Mantener Estado Entre Llamadas

El problema que estamos abordando es que el estado de una mutation generalmente solo es accesible en el componente que inició la mutation. Esto significa que, si tienes diferentes componentes que necesitan saber el estado de una mutation, no pueden acceder a él directamente.

Una solución común es el uso de una biblioteca de gestión de estado, pero esto puede ser excesivo para algunos escenarios. ¿Y si pudiéramos mantener el estado de nuestra mutation dentro de React Query?

## La Solución: Un Hook Personalizado

Para resolver esto, podemos crear un hook personalizado, `useCustomMutation`, que mantiene el control del estado de la mutation, permitiendo que cualquier componente tenga acceso a él. Vamos a analizar cómo funciona el `useCustomMutation`:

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

## Implementando `useCustomMutation`

Puedes usar `useCustomMutation` en tus componentes tal como lo harías con `useMutation`, pero con la ventaja adicional de poder acceder al estado de la mutation desde cualquier lugar de tu aplicación.

Aquí hay un ejemplo de cómo puedes usarlo:

En `queries.ts`:

```jsx
const useMyMutation = () => {
	return useCustomMutation(["mutation", id], async (id: string) => {
		const { data } = await api.post("/api/mutation", { id });
		return data;
	});
};
```

En `component.tsx`:

```jsx
const mutation = queries.useMyMutation();

return (
	<div>
		<button onClick={() => mutation.mutate("id")}>Haz clic en mí</button>
		{mutation.isLoading && <p>Cargando...</p>}
		{mutation.isSuccess && <p>¡Éxito!</p>}
		{mutation.isError && <p>¡Error!</p>}
	</div>
);
```

En `component2.tsx`:

```jsx
const mutation = queries.useMyMutation();

return (
	<div>
		{mutation.isLoading && <p>Cargando...</p>}
		{mutation.isSuccess && <p>¡Éxito!</p>}
		{mutation.isError && <p>¡Error!</p>}
	</div>
);
```

Como puedes ver, tanto `component.tsx` como `component2.tsx` pueden acceder al estado de la misma mutation, a pesar de no estar en el mismo árbol de componentes.

## Conclusión

React Query ofrece una manera poderosa de gestionar tu estado en el servidor, y con un poco de personalización, puede manejar escenarios aún más complejos. Este hook `useCustomMutation` ofrece una solución alternativa cuando una biblioteca de gestión de estado sería demasiado compleja y solo te importan los datos resultantes de la mutation. Proporciona una manera de compartir el estado de una mutation entre diferentes componentes, haciendo que tu código sea más limpio y fácil de mantener.

Recuerda, no es una solución que sirva para todos los casos, pero es una excelente herramienta para tener en tu conjunto de herramientas React cuando te enfrentas a un escenario que requiere compartir el estado de una mutation entre varios componentes. Como siempre, equilibra las necesidades de tu caso de uso específico con la complejidad que diferentes soluciones traen para determinar el mejor enfoque.

---

> _"Comenzamos a perder nuestra vacilación para hacer cosas inmorales cuando perdemos nuestra vacilación para hablar de ellas." — Musonius Rufus_

---
