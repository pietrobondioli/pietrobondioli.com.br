---
lang: "pt"
translationKey: "clnnu4r6o0005l808yddscdrv"
containerName: "How to Separate React Route Declarations (react-router-dom) into Different Files"
slug: "como-separar-suas-rotas-react-em-arquivos-diferentes"
category: "How-to's"
title: "Como separar a declaração de rotas (react-router-dom) no React em arquivos diferentes"
publishedAt: "2023-10-12T23:55:00Z"
lastModified: "2023-10-12T23:55:00Z"
authorName: "Pietro Bondioli"
excerpt: "Talvez você já tenha se deparado com um arquivo de rotas muito grande, e se perguntado se existe uma maneira de separar a declaração de rotas (react-router-dom) no React em arquivos diferentes. Neste artigo, vou mostrar como fazer isso."
imageUrl: "/assets/articles/16-how-to-separate-your-react-routes-into-different-files/cover-image.png"
imageAlt: "Uma árvore de rotas armazenadas em diferentes arquivos, ao lado está o lula molusco com uma aparência de doente/acabado, olhando para as rotas e dizendo 'LGTM' (Looks good to me) com um sorriso feliz."
legacyClaps: 0
---

# Como separar a declaração de rotas (react-router-dom) no React em arquivos diferentes

##### Escrito · 17 de Jul, 2023 / Publicado · 12 de Oct, 2023 · 4 min - Pietro Bondioli

Quando trabalhamos em projetos React de grande escala, frequentemente nos deparamos com arquivos que crescem em complexidade e tamanho. Um exemplo típico é o arquivo que contém todas as rotas do projeto. À medida que o projeto cresce, este arquivo pode se tornar difícil de gerenciar. Este artigo apresentará uma solução simples e eficaz para separar a declaração de rotas (react-router-dom) em diferentes arquivos.

### O problema

A estrutura padrão de um arquivo de rotas no React geralmente envolve a declaração de rotas dentro do componente `<Routes>`. No entanto, um problema surge quando tentamos separar algumas destas rotas em componentes externos. Veja o exemplo abaixo:

```jsx
// CustomRoutes1.tsx
export const CustomRoutes1 = () => {
	return (
		<>
			<Route path="/path1" element={<Element />} />
			<Route path="/some-other-path1" element={<Element />} />
		</>
	);
};

// CustomRoutes2.tsx
export const CustomRoutes2 = () => {
	return (
		<>
			<Route path="/path2" element={<Element />} />
			<Route path="/some-other-path2" element={<Element />} />
		</>
	);
};

// Router.tsx
export const MyRoutes = () => {
	const routes = useRoutes();

	return (
		<Routes>
			<CustomRoutes1 />
			<CustomRoutes2 />
			<Route path="*" element={<NotFound />} />
		</Routes>
	);
};
```

Ao tentar fazer isso, você encontrará um erro. Por alguma razão, o `react-router-dom` não aceita que componentes externos sejam passados como filhos do componente `<Routes>`, mesmo se o componente for uma função que retorna um `React.Fragment` ou uma rota do react-router-dom.

Este problema foi discutido em detalhes na comunidade do React [aqui](https://github.com/remix-run/react-router/discussions/10160).

### A abordagem do Hook

A solução que apresentamos aqui se baseia na abordagem de hooks para contornar essa limitação. Ao invés de tentar declarar as rotas diretamente dentro do componente `<Routes>`, podemos usar um hook personalizado para gerar essas rotas para nós. Veja o exemplo abaixo:

```jsx
// useCustomRouter1.tsx
export const useCustomRouter1 = () => {
	return (
		<>
			<Route path="/path1" element={<Element />} />
			<Route path="/some-other-path1" element={<Element />} />
		</>
	);
};

// useCustomRouter2.tsx
export const useCustomRouter2 = () => {
	return (
		<>
			<Route path="/path2" element={<Element />} />
			<Route path="/some-other-path2" element={<Element />} />
		</>
	);
};

// useRoutes.tsx
export const Router = () => {
	const CustomRouter1 = useCustomRouter1();
	const CustomRouter2 = useCustomRouter2();

	return (
		<BrowserRouter>
			<Routes>
				{/* ... another routes ... */}
				{CustomRouter1}
				{CustomRouter2}
			</Routes>
		</BrowserRouter>
	);
};
```

Aqui, os hooks `useCustomRouter1` e `useCustomRouter2` retornariam JSX válido para as rotas, permitindo que você mantenha seu código de rota organizado sem violar as regras do react-router-dom.

### Conclusão

Gerenciar arquivos de rotas grandes e complexos no React pode ser desafiador. No entanto, usando a abordagem de hooks, podemos efetivamente separar a declaração de rotas em arquivos diferentes, mantendo nosso código limpo e legível. Assim, enquanto aguardamos uma possível solução direta do time do react-router-dom, esta técnica se apresenta como uma alternativa robusta e eficiente.

---

> _"Às vezes, até mesmo viver é um ato de coragem." — Seneca_

---
