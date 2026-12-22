---
lang: "es"
translationKey: "clnnugbsm000qla08vrbqxvv7"
containerName: "How to use \"debounce\" in searches on React - and why it's useful"
slug: "como-usar-debounce-en-busquedas-en-react"
category: "How-to's"
title: "Cómo usar \"debounce\" en búsquedas en React - y por qué es útil"
publishedAt: "2023-10-13T00:03:00Z"
lastModified: "2023-10-13T00:03:00Z"
authorName: "Pietro Bondioli"
excerpt: "En este artículo, mostraré cómo usar la técnica de \"debounce\" en búsquedas en React, y cómo esto puede ser un divisor de aguas en términos de optimización del servidor y experiencia del usuario."
imageUrl: "/assets/articles/17-how-to-debounce-searchs-on-react/cover-image.png"
imageAlt: "Una imagen dividida en el medio, en el lado izquierdo está un usuario con apariencia feliz haciendo clic en un botón de búsqueda, en la derecha hay un servidor en llamas (representando el servidor sobrecargado) y un desarrollador con una cara de desesperación."
legacyClaps: 0
---

# Cómo usar "debounce" en búsquedas en React - y por qué es útil

##### Escrito · 18 de Jul, 2023 / Publicado · 12 de Oct, 2023 · 4 min - Pietro Bondioli

En este artículo, profundizaré en cómo puedes implementar la técnica de "debounce" en búsquedas en React, y por qué hacerlo puede ser un divisor de aguas en términos de optimización del servidor y experiencia del usuario. Primero, vamos a explicar qué es debounce.

## ¿Qué es Debounce?

Debounce, en el contexto de la programación, es una técnica que puedes usar para limitar la tasa a la cual una función se ejecuta. Es increíblemente útil en situaciones en las que deseas esperar a que el usuario deje de escribir para realizar una acción - en nuestro caso, la acción es una función de búsqueda.

Vamos a mirar un ejemplo del mundo real para ilustrar mejor esto. Supongamos que tienes una barra de búsqueda en tu aplicación React. A medida que el usuario escribe su consulta de búsqueda, tu aplicación comienza a filtrar los resultados para cada letra escrita. Esto significa que si un usuario escribe "react", tu función de búsqueda se activará cinco veces ("r", "re", "rea", "reac", "react"). Si la función implica una operación en el servidor, como obtener resultados de una base de datos, estarías haciendo cinco solicitudes al servidor en lugar de una.

Esto no solo sobrecarga innecesariamente tu servidor (imagina a cientos de usuarios haciendo esto simultáneamente), sino que también afecta negativamente la experiencia del usuario. La interfaz parpadearía constantemente mientras intenta mantenerse al día con los datos que cambian rápidamente.

Aquí es donde entra la técnica de debounce.

## El Hook useDebounce

Aquí hay un hook simple y poderoso que puedes usar para debounce en cualquier valor:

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

El hook `useDebounce` toma un valor y un delay. Devuelve un valor "debounced" que solo se actualiza después de que el periodo de delay haya pasado sin que el valor original cambie.

Cuando el valor o el delay cambia, el hook `useEffect` se dispara. Se configura un temporizador para actualizar el valor debounced después del delay. Si el valor original cambia antes de que el delay haya pasado, el temporizador se borra y se establece uno nuevo. Esto evita que el valor debounced se actualice hasta que el usuario haya dejado de escribir durante un periodo de delay especificado.

## Ejemplo de Implementación

Para poner esto en práctica, veamos cómo aplicar esto en una entrada de búsqueda:

```jsx
import { useEffect, useState } from "react";
import { useDebounce } from "./useDebounce";

const SearchBar = () => {
	const [inputValue, setInputValue] = useState("");
	const debouncedSearchTerm = useDebounce(inputValue, 500);

	useEffect(
		() => {
			if (debouncedSearchTerm) {
				// Realiza tu búsqueda aquí con debouncedSearchTerm
			}
		},
		[debouncedSearchTerm] // Llama al efecto solo si el término de búsqueda debounced cambia
	);

	return (
		<input
			type="text"
			placeholder="Buscar..."
			onChange={(e) => setInputValue(e.target.value)}
		/>
	);
};
```

En este código, hacemos debounce del `inputValue` con un delay de 500ms, y luego usamos este `debouncedSearchTerm` para realizar la búsqueda. Esto significa que la función de búsqueda no se ejecutará hasta que hayan pasado 500ms desde que el usuario dejó de escribir, reduciendo significativamente el número de llamadas a la función y posibles solicitudes al servidor.

## ¿Por qué es útil?

Ahora que entendemos el concepto y cómo implementarlo, discutamos las ventajas en detalle.

### Evitar múltiples solicitudes innecesarias al backend

Como vimos en nuestro ejemplo anterior, sin debouncing, escribir un término de búsqueda podría provocar múltiples solicitudes al servidor. Al usar debouncing, aseguramos que solo enviamos una solicitud después de que el usuario dejó de escribir, reduciendo el número de solicitudes.

### Mejorar la experiencia del usuario

La técnica de debounce ayuda a prevenir el parpadeo de la interfaz debido a datos que cambian rápidamente. Esto es particularmente útil para operaciones que requieren comunicación con el servidor y tienen un lag perceptible.

La importancia de esta característica se destaca por el [estudio de la Universidad Aalto y la Universidad de Cambridge](https://userinterfaces.aalto.fi/136Mkeystrokes/resources/chi-18-analysis.pdf) que descubrió que las velocidades de escritura varían mucho entre individuos, con una velocidad media de 52 palabras por minuto y un intervalo medio entre teclas (IKI) de alrededor de 116 ms. Dado estos datos, es evidente que, sin debouncing, una función de búsqueda en vivo podría potencialmente disparar una solicitud de búsqueda para cada tecla presionada, lo que podría conducir a una experiencia de usuario subóptima y posible sobrecarga en el servidor.

## Conclusión

En conclusión, el uso de la técnica de debounce en tus aplicaciones React puede mejorar significativamente tanto la experiencia del usuario como el rendimiento del servidor. Es una herramienta simple y efectiva que todos los desarrolladores React deberían tener en su caja de herramientas.

---

> _"Deja que tus deseos sean gobernados por la razón." — Cicero_

---
