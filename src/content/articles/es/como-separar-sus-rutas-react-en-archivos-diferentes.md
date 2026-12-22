---
lang: "es"
translationKey: "clnnu4r6o0005l808yddscdrv"
containerName: "How to Separate React Route Declarations (react-router-dom) into Different Files"
slug: "como-separar-sus-rutas-react-en-archivos-diferentes"
category: "How-to's"
title: "Cómo separar la declaración de rutas (react-router-dom) en React en archivos diferentes"
publishedAt: "2023-10-12T23:54:00Z"
lastModified: "2023-10-12T23:54:00Z"
authorName: "Pietro Bondioli"
excerpt: "Tal vez te hayas encontrado con un archivo de rutas muy grande, y te has preguntado si existe una forma de separar la declaración de rutas (react-router-dom) en React en archivos diferentes. En este artículo, te mostraré cómo hacerlo."
imageUrl: "/assets/articles/16-how-to-separate-your-react-routes-into-different-files/cover-image.png"
imageAlt: "Un árbol de rutas almacenado en diferentes archivos, al lado está Calamardo con una apariencia enferma/agotada, mirando las rutas y diciendo 'LGTM' (Me parece bien) con una sonrisa feliz."
legacyClaps: 0
---

# Cómo separar la declaración de rutas (react-router-dom) en React en archivos diferentes

##### Escrito · 17 de Jul, 2023 / Publicado · 12 de Oct, 2023 · 4 min - Pietro Bondioli

Cuando trabajamos en proyectos React a gran escala, a menudo nos encontramos con archivos que crecen en complejidad y tamaño. Un ejemplo típico es el archivo que contiene todas las rutas del proyecto. A medida que el proyecto crece, este archivo puede volverse difícil de manejar. Este artículo presentará una solución simple y eficaz para separar la declaración de rutas (react-router-dom) en diferentes archivos.

### El problema

La estructura estándar de un archivo de rutas en React generalmente implica la declaración de rutas dentro del componente `<Routes>`. Sin embargo, surge un problema cuando intentamos separar algunas de estas rutas en componentes externos. Vea el ejemplo a continuación:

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

Al intentar hacer esto, te encontrarás con un error. Por alguna razón, `react-router-dom` no acepta que los componentes externos se pasen como hijos del componente `<Routes>`, incluso si el componente es una función que devuelve un `React.Fragment` o una ruta de react-router-dom.

Este problema fue discutido en detalle en la comunidad de React [aquí](https://github.com/remix-run/react-router/discussions/10160).

### El enfoque Hook

La solución que presentamos aquí se basa en el enfoque de los hooks para sortear esta limitación. En lugar de intentar declarar las rutas directamente dentro del componente `<Routes>`, podemos usar un hook personalizado para generar estas rutas para nosotros. Vea el ejemplo a continuación:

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
				{/* ... other routes ... */}
				{CustomRouter1}
				{CustomRouter2}
			</Routes>
		</BrowserRouter>
	);
};
```

Aquí, los hooks `useCustomRouter1` y `useCustomRouter2` devolverían JSX válido para las rutas, permitiéndote mantener tu código de ruta organizado sin violar las reglas del react-router-dom.

### Conclusión

Gestionar archivos de rutas grandes y complejos en React puede ser desafiante. Sin embargo, utilizando el enfoque de hooks, podemos separar efectivamente la declaración de rutas en archivos diferentes, manteniendo nuestro código limpio y legible. Así, mientras esperamos una posible solución directa del equipo de react-router-dom, esta técnica se presenta como una alternativa robusta y eficiente.

---

> _"A veces, incluso vivir es un acto de coraje." — Seneca_

---
