---
lang: "es"
translationKey: "clnntskg60005la08ryf4qspo"
containerName: "How to solve CORS problems using the Vite proxy"
slug: "como-resolver-problemas-de-cors-usando-el-proxy-de-vite"
category: "How-to's"
title: "Cómo resolver problemas de CORS utilizando el proxy de Vite"
publishedAt: "2023-10-12T23:44:00Z"
lastModified: "2023-10-12T23:44:00Z"
authorName: "Pietro Bondioli"
excerpt: "Al desarrollar aplicaciones front-end, es común la necesidad de realizar solicitudes a un servidor externo, y ahí es donde CORS puede convertirse en un problema. En este artículo, mostraré cómo resolver problemas de CORS utilizando el proxy de Vite."
imageUrl: "/assets/articles/14-how-to-solve-cors-problems-using-vite-proxy/cover-image.png"
imageAlt: "El logo de Vite con una cara neutral diciendo 'Esto está bien' mientras la casa está en llamas (representando problemas de CORS)."
legacyClaps: 0
---

# Cómo resolver problemas de CORS utilizando el proxy de Vite

##### Escrito · 16 de Jul, 2023 / Publicado · 12 de Oct, 2023 · 4 min - Pietro Bondioli

## Introducción

Si eres un desarrollador front-end, es posible que hayas enfrentado problemas con el CORS (Cross Origin Resource Sharing) al intentar realizar solicitudes a un servidor externo. Esto puede ser particularmente problemático al desarrollar un front-end utilizando un servicio de backend remoto. CORS es un mecanismo de seguridad que restringe cómo los recursos de una página web pueden ser solicitados desde otro dominio fuera del dominio desde el cual se sirvió el primer recurso. Sin embargo, existe una forma eficiente de resolver estos problemas utilizando el proxy de Vite.

Antes de sumergirnos en la solución, te animo a que leas mis artículos anteriores, [¿Qué hacer cuando CORS impide el desarrollo?: una solución con Docker y Nginx](/es-ES/articles/resolviendo-problemas-de-cors-con-docker-nginx) y [Guía Ilustrada CORS](/es-ES/articles/guia-ilustrado-cors), para tener una comprensión integral de CORS y cómo puede representar problemas en determinados escenarios.

## Problemas de CORS en el desarrollo front-end

Como desarrollador front-end, es posible que hayas encontrado errores de CORS en algún momento. Cuando realizas una solicitud desde tu aplicación a un servicio de backend remoto ubicado en un dominio o puerto diferente, el navegador aplica la política de mismo origen por razones de seguridad. Esta política restringe a la aplicación hacer solicitudes a un dominio diferente al que tiene origen.

Desafortunadamente, aunque este mecanismo es una medida de seguridad necesaria, puede obstaculizar el proceso de desarrollo, especialmente en situaciones en las que necesitas solicitar recursos de diferentes servidores.

## Resolución de problemas de CORS utilizando el proxy de Vite

Vite ofrece una forma de sortear este problema mediante su mecanismo de proxy integrado. La opción de proxy permite definir rutas que eluden la política de CORS del navegador, redirigiendo estas solicitudes a un servidor objetivo.

A continuación, se muestra un ejemplo de cómo configurar el proxy de Vite para tu aplicación. Ten en cuenta que solo necesitamos centrarnos en la configuración del proxy, y puedes definir el resto de las opciones según las necesidades de tu proyecto.

```ts
// vite.config.ts
/// <reference types="vitest" />

import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), "");

	return {
		server: {
			proxy: {
				"/api": {
					target: env.VITE_API_REAL_URL,
					changeOrigin: true,
					secure: false,
					rewrite: (p) => p.replace(/^\/api/, ""),
				},
			},
			cors: false,
		},
		preview: {
			proxy: {
				"/api": {
					target: env.VITE_API_REAL_URL,
					changeOrigin: true,
					secure: false,
					rewrite: (p) => p.replace(/^\/api/, ""),
				},
			},
			cors: false,
		},
	};
});
```

Aquí configuramos un proxy para la ruta "/api". Todas las solicitudes realizadas a "/api" desde nuestra aplicación serán redirigidas al servidor especificado en "env.VITE_API_REAL_URL".

## Un ejemplo de implementación de servicio

Para ilustrar cómo funciona esto en un escenario real, supongamos que tienes un servicio que busca datos del usuario desde "/api/user". Sin un proxy, podrías enfrentar problemas de CORS. Sin embargo, con la configuración del proxy de Vite, la implementación del servicio puede verse así:

```js
import axios from "axios";

export default class UserService {
	static async getUserData() {
		return await axios.get("/api/user");
	}
}
```

En este servicio, todas las solicitudes a "/api/user" se envían al servidor proxy sin activar la política de CORS, resolviendo así nuestro problema.

## Conclusión

CORS es un mecanismo de seguridad esencial, pero a veces puede dificultar el proceso de desarrollo front-end al trabajar con servidores remotos. Afortunadamente, herramientas de desarrollo como Vite ofrecen soluciones de proxy para sortear estas restricciones durante la fase de desarrollo.

Al configurar correctamente un proxy en tu configuración de Vite, puedes superar los problemas de CORS y agilizar tu proceso de desarrollo. Solo recuerda que esta solución está destinada al entorno de desarrollo, y en producción es una buena idea configurar adecuadamente CORS en tu servidor.

---

> _"La verdadera felicidad es disfrutar del presente, sin una dependencia ansiosa del futuro, no divertirnos con esperanzas o temores, sino estar satisfechos con lo que tenemos, que es suficiente, porque quien es así no quiere nada. Las mayores bendiciones de la humanidad están dentro de nosotros y a nuestro alcance. Un hombre sabio está contento con su suerte, sea cual sea, sin desear lo que no tiene." — Seneca_

---
