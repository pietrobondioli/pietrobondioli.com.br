---
lang: "en"
translationKey: "clnntskg60005la08ryf4qspo"
containerName: "How to solve CORS problems using the Vite proxy"
slug: "how-to-solve-cors-problems-using-vite-proxy"
category: "How-to's"
title: "How to solve CORS problems using the Vite proxy"
publishedAt: "2023-10-12T23:43:00Z"
lastModified: "2023-10-12T23:43:00Z"
authorName: "Pietro Bondioli"
excerpt: "When developing front-end applications, it is common to need to make requests to an external server, and that's where CORS can become a problem. In this article, I will show how to solve CORS problems using the Vite proxy."
imageUrl: "/assets/articles/14-how-to-solve-cors-problems-using-vite-proxy/cover-image.png"
imageAlt: "The Vite logo with a neutral face saying 'This is fine' while the house is on fire (representing CORS issues)."
legacyClaps: 0
---

# How to solve CORS problems using the Vite proxy

#### Written · Jul 16, 2023 / Published · Oct 12, 2023 · 4 min - Pietro Bondioli

## Introduction

If you are a front-end developer, you might have faced issues with Cross-Origin Resource Sharing (CORS) while trying to make requests to an external server. This can be especially troublesome while developing a front-end using a remote backend service. CORS is a security feature that restricts how resources on a web page can be requested from another domain outside the domain from which the first resource was served. However, there's an efficient way to solve these problems using the Vite proxy.

Before diving into the solution, I encourage you to read my previous articles, [What to do when CORS prevents development: a solution with Docker and Nginx](/en-US/articles/solving-cors-problems-with-docker-nginx) and [CORS Illustrated Guide](/en-US/articles/cors-illustrated-guide) to have a comprehensive understanding of CORS and how it can pose problems in certain scenarios.

## CORS Issues with Front-End Development

As a front-end developer, you might have encountered the dreaded CORS error at some point. When you make a request from your application to a remote backend service residing on a different domain or port, the browser enforces the same-origin policy for security reasons. This policy restricts the application from making requests to a different domain than it originated from.

Unfortunately, while this mechanism is a necessary security measure, it can hinder the development process, especially in situations where you need to request resources from different servers.

## Solving CORS Problems Using Vite Proxy

Vite provides a way to bypass this problem using its built-in proxying mechanism. The proxy option allows you to define routes that will bypass the browser's CORS policy, forwarding these requests to a target server.

Below is an example of how to configure the Vite proxy for your application. Notice that we only need to focus on the proxy configuration, and you can set the rest of the options as per your project's requirements.

```js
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

Here, we've configured a proxy for the "/api" route. All requests made to "/api" from our application will be rerouted to the server specified in "env.VITE_API_REAL_URL".

## An Example of a Service Implementation

To illustrate how this works in a real-world scenario, let's say you have a service that fetches user data from "/api/user". Without a proxy, you might face CORS issues. But, with the Vite proxy setup, the service implementation might look like this:

```js
import axios from "axios";

export default class UserService {
	static async getUserData() {
		return await axios.get("/api/user");
	}
}
```

In this service, all requests to "/api/user" are sent to the proxy server without triggering the CORS policy, thus solving our problem.

## Conclusion

CORS is an essential security feature but can sometimes hinder the front-end development process when dealing with multiple servers. Fortunately, development tools like Vite provide proxying solutions to bypass these restrictions during the development phase.

By correctly setting up a proxy in your Vite configuration, you can overcome CORS problems and streamline your development process. Just remember that this solution is intended for the development environment and does not solve CORS problems in a production setting. In production, it's a good idea to configure CORS properly on your server.

---

> _"True happiness is to enjoy the present, without anxious dependence upon the future, not to amuse ourselves with either hopes or fears but to rest satisfied with what we have, which is sufficient, for he that is so wants nothing. The greatest blessings of mankind are within us and within our reach. A wise man is content with his lot, whatever it may be, without wishing for what he has not." — Seneca_

---
