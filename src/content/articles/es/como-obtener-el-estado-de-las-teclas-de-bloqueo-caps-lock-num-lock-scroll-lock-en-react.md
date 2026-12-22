---
lang: "es"
translationKey: "clnnti1ej0000la080msmly3r"
containerName: "How to Get the State of 'Lock Keys' (Caps Lock, Num Lock, Scroll Lock) in React"
slug: "como-obtener-el-estado-de-las-teclas-de-bloqueo-caps-lock-num-lock-scroll-lock-en-react"
category: "How-to's"
title: "Cómo obtener el estado de las 'Teclas de Bloqueo' (Caps Lock, Num Lock, Scroll Lock) en React"
publishedAt: "2023-10-12T23:38:00Z"
lastModified: "2023-10-12T23:38:00Z"
authorName: "Pietro Bondioli"
excerpt: "En este artículo, mostraré cómo obtener el estado de las 'Teclas de Bloqueo' (Caps Lock, Num Lock, Scroll Lock) en React, sin necesidad de instalar ninguna biblioteca externa."
imageUrl: "/assets/articles/12-how-to-get-keylock-state-on-react/cover-image.png"
imageAlt: "El logo de React con una cara sospechosa mirando las teclas de bloqueo (Caps Lock, Num Lock, Scroll Lock)."
legacyClaps: 0
---

# Cómo obtener el estado de las teclas de bloqueo (Caps Lock, Num Lock, Scroll Lock) en React

##### Escrito · 15 de Jul, 2023 / Publicado · 12 de Oct, 2023 · 4 min - Pietro Bondioli

En React, puede haber ocasiones en las que necesite conocer el estado de ciertas teclas de bloqueo, como Caps Lock, Num Lock o Scroll Lock. Esta información puede ser útil para mostrar notificaciones o proporcionar señales visuales a los usuarios. En este artículo, mostraré cómo obtener el estado de estas teclas de bloqueo en React sin la necesidad de instalar ninguna biblioteca externa.

## El hook `useKeyLock`

Para lograr esta tarea, podemos crear un hook personalizado de React llamado `useKeyLock`. Este hook escuchará el evento `keydown` en la ventana y actualizará el estado en función del estado de la tecla de bloqueo objetivo. Aquí está la implementación del hook `useKeyLock`:

```js
import { useEffect, useState } from "react";

type KeyLock = "CapsLock" | "NumLock" | "ScrollLock";

export const useKeyLock = (targetKey: KeyLock) => {
	const [isKeyLocked, setIsKeyLocked] = useState(false);

	const checkKeyState = (event: KeyboardEvent) => {
		if (event.key !== targetKey) {
			setIsKeyLocked(event.getModifierState(targetKey));
			return;
		}

		setIsKeyLocked(!event.getModifierState(targetKey));
	};

	useEffect(() => {
		window.addEventListener("keydown", checkKeyState);

		return () => {
			window.removeEventListener("keydown", checkKeyState);
		};
	}, [targetKey]);

	return isKeyLocked;
};
```

El hook `useKeyLock` toma un parámetro `targetKey`, que especifica la tecla de bloqueo que queremos monitorear. Devuelve un valor booleano que indica si la tecla de bloqueo está actualmente activa o no.

## Ejemplo de uso

Ahora veamos un ejemplo de cómo utilizar el hook `useKeyLock` en un componente de React:

```js
import React from "react";
import { useKeyLock } from "./useKeyLock";

const LockKeyStatus = () => {
	const capsLock = useKeyLock("CapsLock");
	const numLock = useKeyLock("NumLock");
	const scrollLock = useKeyLock("ScrollLock");

	return (
		<div>
			<p>Caps Lock: {capsLock ? "Activado" : "Desactivado"}</p>
			<p>Num Lock: {numLock ? "Activado" : "Desactivado"}</p>
			<p>Scroll Lock: {scrollLock ? "Activado" : "Desactivado"}</p>
		</div>
	);
};

export default LockKeyStatus;
```

En este ejemplo, importamos el hook `useKeyLock` y lo usamos para obtener el estado de tres teclas de bloqueo: Caps Lock, Num Lock y Scroll Lock. Luego, mostramos el estado actual de cada tecla de bloqueo en el componente.

## Comprendiendo los usos del hook `useKeyLock`

El hook `useKeyLock` puede ser útil en varios escenarios. Aquí hay algunos ejemplos:

1. **Indicación visual**: Puede utilizar el estado de la tecla de bloqueo para proporcionar señales visuales al usuario. Por ejemplo, podría mostrar un icono o cambiar el estilo de un componente cuando una tecla de bloqueo esté activa.

2. **Notificación**: Si una tecla de bloqueo está activa, es posible que desee mostrar una notificación al usuario. Esto puede ser particularmente útil al ingresar información sensible, como contraseñas, donde el estado de la tecla Caps Lock puede afectar la entrada.

3. **Validación de formularios**: Los estados de las teclas de bloqueo se pueden utilizar para la validación de formularios. Por ejemplo, puede mostrar un mensaje de error si la tecla Caps Lock está activa mientras el usuario ingresa una contraseña.

4. **Accesibilidad**: El estado de las teclas de bloqueo puede contribuir a mejorar la accesibilidad. Puede proporcionar retroalimentación audible o visual a los usuarios que dependen de tecnologías de asistencia cuando una tecla de bloqueo está habilitada.

Al aprovechar el hook `useKeyLock`, puede incorporar fácilmente estas funcionalidades en sus aplicaciones de React.

## Conclusión

En este artículo, exploramos cómo obtener el estado de las teclas de bloqueo (Caps Lock, Num Lock, Scroll Lock) en React. Creamos un hook personalizado llamado `useKeyLock` que nos permite monitorear el estado de estas teclas de bloqueo en un componente de React. También discutimos varios casos de uso donde esta funcionalidad puede ser beneficiosa, como proporcionar señales visuales, notificaciones y mejorar la accesibilidad. Al aprovechar este hook, puede mejorar la experiencia del usuario y agregar características valiosas a sus aplicaciones de React.

---

> _"Piensa en tus muchos años de procrastinación; cómo los dioses te han otorgado repetidamente más períodos de gracia, de los cuales no has aprovechado. Es hora ahora de comprender la naturaleza del universo al que perteneces, y de ese Poder controlador del cual eres descendiente; y entender que tu tiempo tiene un límite establecido. Úsalo, entonces, para avanzar en tu iluminación; o se habrá ido, y nunca más estará en tu poder de nuevo." — Marcus Aurelius_

---
