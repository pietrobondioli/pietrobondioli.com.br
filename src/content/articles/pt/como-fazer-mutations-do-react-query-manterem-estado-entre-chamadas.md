---
lang: "pt"
translationKey: "clneozi250003l208e4c8vyxa"
containerName: "How to make React Query mutations keep state between calls"
slug: "como-fazer-mutations-do-react-query-manterem-estado-entre-chamadas"
category: "How-to's"
title: "Como fazer mutations do React Query manterem estado entre chamadas"
publishedAt: "2023-10-06T14:21:00Z"
lastModified: "2023-10-06T14:21:00Z"
authorName: "Pietro Bondioli"
excerpt: "Se você já usou React Query, provavelmente já encontrou o problema das mutations não manterem estado entre chamadas, tornando um desafio separar suas mutations em diferentes arquivos ou compartilhar estados entre componentes sem o uso de uma biblioteca de gerenciamento de estado. Neste artigo, vou mostrar como fazer mutations do React Query manterem estado entre chamadas."
imageUrl: "/assets/articles/7-how-to-make-react-query-mutations-keep-state-between-calls/cover-image.jpg"
imageAlt: "O logo do react query, juntamente com alguns icones e setas simbolizando uma mutation sendo acessada por diferentes componentes."
legacyClaps: 0
---

# Como fazer mutations do React Query manterem estado entre chamadas

##### Escrito · 12 de Jul, 2023 / Publicado · 06 de Out, 2023 · 4 min - Pietro Bondioli

React Query tem se mostrado uma ferramenta indispensável para inúmeros desenvolvedores, auxiliando no gerenciamento eficiente de estados assíncronos em suas aplicações React. Possui uma gama de recursos robustos, sendo as mutations um dos mais notáveis. Essas mutations nos permitem executar e regular mudanças do lado do servidor através de requisições POST, PATCH, DELETE ou PUT. Apesar de sua habilidade, o React Query apresenta um obstáculo que comumente confunde os desenvolvedores: a incapacidade das mutations em preservar seu estado entre chamadas.

Digamos que você tenha uma mutation que é chamada (mutada) em um componente filho, mas os dados resultantes são importantes para o componente pai também. Tradicionalmente, você pode tentar resolver isso usando gerenciadores de estado ou passando estados ao redor, mas isso pode adicionar complexidade desnecessária ao seu código. Neste artigo, mostrarei uma alternativa mais simples usando um hook personalizado que mantém o estado entre chamadas de mutation, tornando-o acessível entre diferentes componentes.

## Entendendo mutations do React Query

Para começar, vamos revisar rapidamente o que é uma mutation do React Query. As mutations no React Query são usadas para fazer mutations do lado do servidor (como criar, atualizar ou deletar dados), mantendo o controle de seus estados de carregamento, erro, sucesso e até mesmo seus resultados. Em resumo, as mutations lidam com o estado de qualquer alteração que você faça nos seus dados do servidor.

## O Desafio: Manter Estado Entre Chamadas

O problema que estamos abordando é que o estado de uma mutation geralmente é acessível apenas no componente que iniciou a mutation. Isso significa que, se você tem diferentes componentes que precisam saber o estado de uma mutation, eles não podem acessá-lo diretamente.

Uma solução comum é o uso de uma biblioteca de gerenciamento de estado, mas isso pode ser excessivo para alguns cenários. E se pudéssemos manter o estado de nossa mutation dentro do próprio React Query?

## A Solução: Um Hook Personalizado

Para resolver isso, podemos criar um hook personalizado, `useCustomMutation`, que mantém o controle do estado da mutation, permitindo que qualquer componente tenha acesso a ele. Vamos analisar como o `useCustomMutation` funciona:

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

Você pode usar `useCustomMutation` em seus componentes assim como faria com `useMutation`, mas com a vantagem adicional de poder acessar o estado da mutation de qualquer lugar da sua aplicação.

Aqui está um exemplo de como você pode usá-lo:

Em `queries.ts`:

```jsx
const useMyMutation = () => {
	return useCustomMutation(["mutation", id], async (id: string) => {
		const { data } = await api.post("/api/mutation", { id });
		return data;
	});
};
```

Em `component.tsx`:

```jsx
const mutation = queries.useMyMutation();

return (
	<div>
		<button onClick={() => mutation.mutate("id")}>Clique em mim</button>
		{mutation.isLoading && <p>Carregando...</p>}
		{mutation.isSuccess && <p>Sucesso!</p>}
		{mutation.isError && <p>Erro!</p>}
	</div>
);
```

Em `component2.tsx`:

```jsx
const mutation = queries.useMyMutation();

return (
	<div>
		{mutation.isLoading && <p>Carregando...</p>}
		{mutation.isSuccess && <p>Sucesso!</p>}
		{mutation.isError && <p>Erro!</p>}
	</div>
);
```

Como você pode ver, tanto `component.tsx` quanto `component2.tsx` podem acessar o estado da mesma mutation, apesar de não estarem na mesma árvore de componentes.

## Conclusão

React Query oferece uma maneira poderosa de gerenciar seu estado no servidor, e com um pouco de personalização, pode lidar com cenários ainda mais complexos. Este hook `useCustomMutation` oferece uma solução alternativa quando uma biblioteca de gerenciamento de estado seria muito complexa e você se importa apenas com os dados resultantes da mutation. Ele oferece uma maneira de compartilhar o estado de uma mutation entre diferentes componentes, tornando seu código mais limpo e fácil de manter.

Lembre-se, não é uma solução que serve para todos os casos, mas é uma excelente ferramenta para ter em seu conjunto de ferramentas React quando você se depara com um cenário que requer compartilhar o estado de uma mutation entre vários componentes. Como sempre, equilibre as necessidades de seu caso de uso específico com a complexidade que diferentes soluções trazem para determinar a melhor abordagem.

---

> _"Começamos a perder nossa hesitação em fazer coisas imorais quando perdemos nossa hesitação em falar delas." — Musonius Rufus_

---
