---
lang: "en"
translationKey: "clnnu4r6o0005l808yddscdrv"
containerName: "How to Separate React Route Declarations (react-router-dom) into Different Files"
slug: "how-to-separate-your-react-routes-into-different-files"
category: "How-to's"
title: "How to Separate React Route Declarations (react-router-dom) into Different Files"
publishedAt: "2023-10-12T23:53:00Z"
lastModified: "2023-10-12T23:53:00Z"
authorName: "Pietro Bondioli"
excerpt: "Maybe you have already came across a really large route file and wondered if there's a way to split the (react-router-dom) route declaration in React into different files. In this article, I will show you how to do it."
imageUrl: "/assets/articles/16-how-to-separate-your-react-routes-into-different-files/cover-image.png"
imageAlt: "A routing tree stored in different files, next to it is Squidward with a sick/exhausted appearance, looking at the routes and saying 'LGTM' (Looks good to me) with a happy smile."
legacyClaps: 0
---

# How to Separate React Route Declarations (react-router-dom) into Different Files

#### Written · Jul 17, 2023 / Published · Oct 12, 2023 · 4 min - Pietro Bondioli

When working on large-scale React projects, we often encounter files that grow in complexity and size. A typical example is the file containing all the project's routes. As the project grows, this file can become hard to manage. This article will present a simple and effective solution to separate the react-router-dom route declaration into different files.

### The problem

The standard structure of a route file in React typically involves declaring routes within the `<Routes>` component. However, an issue arises when we try to separate some of these routes into external components. See the example below:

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

When attempting to do this, you'll encounter an error. For some reason, react-router-dom doesn't accept external components being passed as children to the `<Routes>` component, even if the component is a function that returns a `React.Fragment` or a react-router-dom route.

This problem was discussed in detail within the React community [here](https://github.com/remix-run/react-router/discussions/10160).

### The Hook approach

The solution we present here relies on the hook approach to circumvent this limitation. Instead of attempting to declare the routes directly within the `<Routes>` component, we can use a custom hook to generate these routes for us. See the example below:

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

Here, the `useCustomRouter1` and `useCustomRouter2` hooks would return valid JSX for the routes, allowing you to keep your route code organized without breaking react-router-dom rules.

### Conclusion

Managing large and complex route files in React can be challenging. However, by using the hook approach, we can effectively separate route declarations into different files, keeping our code clean and readable. Thus, while we wait for a possible direct solution from the react-router-dom team, this technique stands as a robust and efficient alternative.

---

> _"Sometimes even to live is an act of courage." — Seneca_

---
