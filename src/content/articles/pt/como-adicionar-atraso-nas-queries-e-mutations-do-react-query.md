---
lang: "pt"
translationKey: "clnazwa6o0000mj08f0z23rpj"
containerName: "How to Add Delay to React Query Mutations and Queries - and Why You Would Do That"
slug: "como-adicionar-atraso-nas-queries-e-mutations-do-react-query"
category: "How-to's"
title: "Como Adicionar Atraso nas Queries e Mutations do React Query - e Por Que Você Faria Isso"
publishedAt: "2023-10-05T00:16:00Z"
lastModified: "2023-10-05T00:16:00Z"
authorName: "Pietro Bondioli"
excerpt: "Neste artigo, mostrarei como adicionar atraso às queries e mutations do React Query, e por que você faria isso."
imageUrl: "/assets/articles/6-how-to-delay-react-query-mutations-and-queries/cover-image.jpg"
imageAlt: "O logo do react query com uma praia ao fundo. Nas laterais, há duas mãos de cada lado (A Criação de Adão) tocando um ícone de carregamento."
legacyClaps: 0
---

# Como Adicionar Atraso nas Mutações e Consultas do React Query - e Por Que Você Faria Isso

##### Escrito - 10 de Jul, 2023 · Publicado - 04 de Out, 2023 · 4 min - Pietro Bondioli

Neste artigo, vamos explorar como introduzir um atraso na execução de mutações e consultas usando o React Query. Ao aplicar essa técnica, você melhorará a experiência do usuário em seu aplicativo, garantindo que as animações de carregamento sejam exibidas de maneira consistente, eliminando o piscar de conteúdo e fornecendo uma interação geral mais suave.

## O que é React Query?

React Query é uma biblioteca poderosa e flexível para buscar, armazenar em cache, sincronizar e atualizar dados assíncronos em seus aplicativos React. React Query fornece uma infinidade de hooks para gerenciar seus dados, dois dos quais são `useQuery` e `useMutation`. `useQuery` é usado para buscar dados, e `useMutation` é usado para criar, atualizar ou excluir dados.

## Como podemos adicionar atraso?

Para introduzir um atraso na execução de consultas e mutações, podemos usar dois hooks personalizados, `useDelayedQuery` e `useDelayedMutation`, ambos os quais utilizam uma função auxiliar chamada `createDelayedFunction`.

Vamos explorar cada um desses componentes em detalhes.

### O Hook `useDelayedQuery`

Este hook aceita uma chave de consulta, uma função de consulta e um objeto de opções como parâmetros. O objeto de opções tem uma propriedade adicional, `delay`, que por padrão é 400ms. Esse atraso representa o tempo mínimo que a consulta levará para ser executada, o que pode ajudar a evitar piscar na UI.

Aqui está a implementação em TypeScript:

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

E aqui está o equivalente em JavaScript puro:

```js
import { useQuery } from "@tanstack/react-query";

import { createDelayedFunction } from "/path/to/createDelayedFunction";

export const useDelayedQuery = (queryKey, queryFn, options = {}) => {
	const delayedFn = createDelayedFunction(queryFn, options.delay || 400);

	return useQuery(queryKey, delayedFn, options);
};
```

### O Hook `useDelayedMutation`

O hook `useDelayedMutation` é semelhante ao `useDelayedQuery`, mas é usado para mutações. Ele também aceita um parâmetro `delay` para controlar o tempo mínimo de execução da mutação.

A implementação em TypeScript:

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

E o equivalente em JavaScript

puro:

```js
import { useMutation } from "@tanstack/react-query";

import { createDelayedFunction } from "/path/to/createDelayedFunction";

export const useDelayedMutation = (mutationKey, mutationFn, options = {}) => {
	const delayedFn = createDelayedFunction(mutationFn, options.delay || 400);

	return useMutation(mutationKey, delayedFn, options);
};
```

### A Função Auxiliar `createDelayedFunction`

Essa função auxiliar é o coração do nosso mecanismo de atraso. Ela cria uma nova função que atrasa a execução de uma determinada função por um certo tempo.

Aqui está a implementação em TypeScript:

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

E o equivalente em JavaScript puro:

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

## Exemplo de Implementação

Vamos considerar um exemplo prático onde buscamos uma lista de usuários de uma API. Com nosso hook `useDelayedQuery`, podemos garantir que a animação de carregamento seja exibida por pelo menos 400ms, o que pode ajudar a evitar piscar na UI.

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
		return <div>Carregando...</div>;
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

## Por que você faria isso?

Introduzir um atraso na execução de mutações e consultas pode melhorar significativamente a experiência do usuário. Ao garantir um tempo mínimo de carregamento, evitamos uma situação em que a animação de carregamento pisca rapidamente, o que pode ser desconfortável para o usuário. Em vez disso, fornecemos uma interação mais suave e previsível ao usuário.

Além disso, ao controlar o tempo de execução, podemos garantir que os usuários sempre vejam algum tipo de feedback, como um spinner de carregamento, mesmo quando os dados carregarem rapidamente. Isso dá aos usuários uma melhor compreensão do que está acontecendo no aplicativo e o torna mais responsivo.

## Conclusão

Neste artigo, exploramos como adicionar um atraso às mutações e consultas do React Query, garantindo uma experiência de usuário mais suave. Examinamos os hooks `useDelayedQuery` e `useDelayedMutation`, bem como a função auxiliar `createDelayedFunction`, e demonstramos como implementá-los em um exemplo prático. Lembre-se, a experiência do usuário é fundamental, e essas técnicas podem melhorar muito a responsividade percebida do seu aplicativo.

---

> _"Por quanto tempo você vai esperar antes de exigir o melhor para si mesmo?" — Epictetus_

---
