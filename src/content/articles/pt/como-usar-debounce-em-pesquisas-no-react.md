---
lang: "pt"
translationKey: "clnnugbsm000qla08vrbqxvv7"
containerName: "How to use \"debounce\" in searches on React - and why it's useful"
slug: "como-usar-debounce-em-pesquisas-no-react"
category: "How-to's"
title: "Como usar \"debounce\" em pesquisas no React - e por que isso é útil"
publishedAt: "2023-10-13T00:04:00Z"
lastModified: "2023-10-13T00:04:00Z"
authorName: "Pietro Bondioli"
excerpt: "Neste artigo, mostrarei como usar a técnica de \"debounce\" em pesquisas no React, e como isso pode ser um divisor de águas em termos de otimização de servidor e experiência do usuário."
imageUrl: "/assets/articles/17-how-to-debounce-searchs-on-react/cover-image.png"
imageAlt: "Uma imagem separada no meio, ao lado esquerdo está um usuário com aparência feliz clicando num botão de pesquisa, na esquerda está um servidor pegando fogo (representando o servidor sobrecarregado) e um desenvolvedor com uma cara de desespero"
legacyClaps: 2
---

# Como usar "debounce" em pesquisas no React - e por que é útil

##### Escrito · 17 de Jul, 2023 / Publicado · 12 de Oct, 2023 · 4 min - Pietro Bondioli

Neste artigo, vou me aprofundar em como você pode implementar a técnica de "debounce" em pesquisas no React, e por que fazer isso pode ser um divisor de águas em termos de otimização de servidor e experiência do usuário. Primeiro, vamos explicar o que é debounce.

## O que é Debounce?

Debounce, no contexto de programação, é uma técnica que você pode usar para limitar a taxa na qual uma função é executada. É incrivelmente útil em situações em que você deseja esperar que o usuário pare de digitar para realizar uma ação - no nosso caso, a ação é uma função de pesquisa.

Vamos dar uma olhada em um exemplo do mundo real para ilustrar melhor isso. Suponha que você tenha uma barra de pesquisa em seu aplicativo React. Conforme o usuário digita sua consulta de pesquisa, seu aplicativo começa a filtrar os resultados para cada letra digitada. Isso significa que se um usuário digita "react", sua função de pesquisa será acionada cinco vezes ("r", "re", "rea", "reac", "react"). Se a função envolver uma operação no servidor, como buscar resultados de um banco de dados, você estará fazendo cinco solicitações ao servidor em vez de uma.

Isso não só sobrecarrega desnecessariamente seu servidor (imagine centenas de usuários fazendo isso simultaneamente), mas também afeta negativamente a experiência do usuário. A interface piscaria constantemente enquanto tenta acompanhar os dados que mudam rapidamente.

Aqui entra a técnica de debounce.

## O Hook useDebounce

Aqui está um hook simples e poderoso que você pode usar para debounce em qualquer valor:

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

O hook `useDebounce` recebe um valor e um delay. Ele retorna um valor "debounced" que só atualiza após o período de delay passar sem que o valor original mude.

Quando o valor ou delay muda, o hook `useEffect` é disparado. Um timer é configurado para atualizar o valor debounced após o delay. Se o valor original mudar antes de o delay passar, o timer é limpo e um novo é definido. Isso impede que o valor debounced seja atualizado até que o usuário tenha parado de digitar por um período de delay especificado.

## Exemplo de Implementação

Para colocar isso em prática, vamos ver como aplicar isso em uma entrada de pesquisa:

```jsx
import { useEffect, useState } from "react";
import { useDebounce } from "./useDebounce";

const SearchBar = () => {
	const [inputValue, setInputValue] = useState("");
	const debouncedSearchTerm = useDebounce(inputValue, 500);

	useEffect(
		() => {
			if (debouncedSearchTerm) {
				// Realize sua pesquisa aqui com debouncedSearchTerm
			}
		},
		[debouncedSearchTerm] // Chame o efeito apenas se o termo de pesquisa debounced mudar
	);

	return (
		<input
			type="text"
			placeholder="Pesquisar..."
			onChange={(e) => setInputValue(e.target.value)}
		/>
	);
};
```

Neste código, fazemos o debounce do `inputValue` com um delay de 500ms, e então usamos este `debouncedSearchTerm` para realizar a pesquisa. Isso significa que a função de pesquisa não será executada até que tenham passado 500ms desde que o usuário parou de digitar, reduzindo significativamente o número de chamadas de função e potenciais solicitações ao servidor.

## Por que é útil?

Agora que entendemos o conceito e como implementá-lo, vamos discutir as vantagens em detalhe.

### Evitar múltiplas solicitações desnecessárias ao backend

Como vimos em nosso exemplo anterior, sem debouncing, digitar um termo de pesquisa poderia causar múltiplas solicitações ao servidor. Ao usar debouncing, garantimos que só enviamos uma solicitação depois que o usuário parou de digitar, reduzindo o número de solicitações.

### Melhorar a experiência do usuário

A técnica de debounce ajuda a prevenir a oscilação da interface devido a dados que mudam rapidamente. Isso é particularmente útil para operações que requerem comunicação com o servidor e têm um lag perceptível.

A importância deste recurso é destacada pelo [estudo da Universidade Aalto e da Universidade de Cambridge](https://userinterfaces.aalto.fi/136Mkeystrokes/resources/chi-18-analysis.pdf) que descobriu que as velocidades de digitação variam muito entre os indivíduos, com uma velocidade média de 52 palavras por minuto e um intervalo médio entre as teclas (IKI) de cerca de 116 ms. Logo, é evidente que, sem debouncing, um recurso de pesquisa ao vivo poderia potencialmente disparar uma solicitação de pesquisa para cada tecla pressionada, o que pode levar a uma experiência de usuário sub-ótima e possível sobrecarga no servidor.

## Conclusão

Em conclusão, a utilização da técnica de debounce em seus aplicativos React pode melhorar muito tanto a experiência do usuário quanto o desempenho do servidor. É uma ferramenta simples e eficaz que todos os desenvolvedores React devem ter em sua caixa de ferramentas.

---

> _"Deixe seus desejos serem governados pela razão." — Cicero_

---
