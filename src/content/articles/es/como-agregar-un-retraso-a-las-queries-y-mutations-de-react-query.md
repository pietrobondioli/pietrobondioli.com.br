---
lang: "es"
translationKey: "clnazwa6o0000mj08f0z23rpj"
containerName: "How to Add Delay to React Query Mutations and Queries - and Why You Would Do That"
slug: "como-agregar-un-retraso-a-las-queries-y-mutations-de-react-query"
category: "How-to's"
title: "Cómo agregar un retraso a las queries y mutations de React Query - y por qué deberías hacerlo"
publishedAt: "2023-10-05T00:14:00Z"
lastModified: "2023-10-05T00:15:00Z"
authorName: "Pietro Bondioli"
excerpt: "En este artículo, te mostraré cómo agregar un retraso a las queries y mutations de React Query, y por qué deberías hacerlo."
imageUrl: "/assets/articles/6-how-to-delay-react-query-mutations-and-queries/cover-image.jpg"
imageAlt: "El logo de react query con una playa detrás de él. A los lados, hay dos manos en cada lado (La Creación de Adán) tocando un icono de carga."
legacyClaps: 1
---

# Cómo agregar un retraso a las queries y mutations de React Query - y por qué deberías hacerlo

##### Escrito - 10 de Jul, 2023 · Publicado - 04 de Oct, 2023 · 4 min - Pietro Bondioli

En este artículo, profundizaremos en cómo podemos introducir un retraso en la ejecución de queries y mutations utilizando React Query. Al aplicar esta técnica, mejorarás la experiencia del usuario en tu aplicación asegurándote de que las animaciones de carga se muestren de manera constante, eliminando el parpadeo del contenido y proporcionando una interacción general más suave.

## ¿Qué es React Query?

React Query es una biblioteca poderosa y flexible para buscar, almacenar en caché, sincronizar y actualizar datos asíncronos en tus aplicaciones React. React Query proporciona una multitud de hooks para administrar tus datos, dos de los cuales son `useQuery` y `useMutation`. `useQuery` se usa para obtener datos, y `useMutation` se usa para crear, actualizar o eliminar datos.

## ¿Cómo podemos agregar un retraso?

Para introducir un retraso en la ejecución de mutations y queries, podemos hacer uso de dos hooks personalizados, `useDelayedQuery` y `useDelayedMutation`, ambos utilizan una función auxiliar llamada `createDelayedFunction`.

Vamos a explorar cada uno de estos componentes en detalle.

### El hook `useDelayedQuery`

Este hook acepta una clave de consulta, una función de consulta y un objeto de opciones como parámetros. El objeto de opciones tiene una propiedad adicional, `delay`, que tiene un valor predeterminado de 400ms. Este retraso representa la cantidad mínima de tiempo que la consulta tardará en ejecutarse, lo que puede ayudar a evitar el parpadeo de la interfaz de usuario.

Aquí está la implementación en TypeScript:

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

Y aquí está el equivalente en JavaScript puro:

```js
import { useQuery } from "@tanstack/react-query";

import { createDelayedFunction } from "/path/to/createDelayedFunction";

export const useDelayedQuery = (queryKey, queryFn, options = {}) => {
	const delayedFn = createDelayedFunction(queryFn, options.delay || 400);

	return useQuery(queryKey, delayedFn, options);
};
```

### El hook `useDelayedMutation`

El hook `useDelayedMutation` es similar a `useDelayedQuery`, pero se usa para queries. También acepta un parámetro `delay` para controlar el tiempo mínimo de ejecución de la mutación.

La implementación en TypeScript:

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

Y el equivalente en JavaScript puro:

```js
import { useMutation } from "@tanstack/react-query";

import { createDelayedFunction } from "/path/to/createDelayedFunction";

export const useDelayedMutation = (mutationKey, mutationFn, options = {}) => {
	const delayedFn = createDelayedFunction(mutationFn, options.delay || 400);

	return useMutation(mutationKey, delayedFn, options);
};
```

### La función auxiliar `createDelayedFunction`

Esta función auxiliar es el corazón de nuestro mecanismo de retraso. Crea una nueva función que retrasa la ejecución de una función dada durante una cierta cantidad de tiempo.

Aquí está la implementación en TypeScript:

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

Y el equivalente en JavaScript puro:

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

## Ejemplo de implementación

Consideremos un ejemplo del mundo real en el que obtenemos una lista de usuarios de una API. Con nuestro hook `useDelayedQuery`, podemos asegurarnos de que la animación de carga se muestre durante al menos 400ms, lo que puede ayudar a evitar el parpadeo en la interfaz de usuario.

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
		return <div>Cargando...</div>;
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

## ¿Por qué querrías hacer eso?

Introducir un retraso en la ejecución de queries y mutations puede mejorar significativamente la experiencia del usuario. Al asegurar un tiempo mínimo de carga, evitamos una situación donde la animación de carga parpadea rápidamente encendiéndose y apagándose, lo cual puede resultar desconcertante para el usuario. En cambio, proporcionamos una interacción más suave y predecible para el usuario.

Además, al controlar el tiempo de ejecución, podemos asegurarnos de que los usuarios siempre vean alguna forma de retroalimentación, como un spinner de carga, incluso cuando los datos se cargan rápidamente. Esto proporciona a los usuarios una mejor idea de lo que está ocurriendo en la aplicación y hace que se sienta más receptiva.

## Conclusión

En este artículo, exploramos cómo agregar un retraso a las queries y mutations de React Query, asegurando una experiencia de usuario más suave. Examinamos los hooks `useDelayedQuery` y `useDelayedMutation`, así como la función auxiliar `createDelayedFunction`, y demostramos cómo implementarlos en un ejemplo práctico. Recuerda, la experiencia del usuario es primordial, y estas técnicas pueden mejorar enormemente la percepción de la capacidad de respuesta de tu aplicación.

---

> _"¿Cuánto tiempo vas a esperar antes de exigir lo mejor para ti mismo?" — Epictetus_

---
