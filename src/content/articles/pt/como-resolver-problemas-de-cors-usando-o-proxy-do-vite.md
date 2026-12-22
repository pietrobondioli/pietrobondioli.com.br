---
lang: "pt"
translationKey: "clnntskg60005la08ryf4qspo"
containerName: "How to solve CORS problems using the Vite proxy"
slug: "como-resolver-problemas-de-cors-usando-o-proxy-do-vite"
category: "How-to's"
title: "Como resolver problemas de CORS usando o proxy do Vite"
publishedAt: "2023-10-12T23:46:00Z"
lastModified: "2023-10-12T23:46:00Z"
authorName: "Pietro Bondioli"
excerpt: "Ao desenvolver aplicações front-end, é comum a necessidade de fazer requisições para um servidor externo, e é aí que o CORS pode se tornar um problema. Neste artigo, mostrarei como resolver problemas de CORS usando o proxy do Vite."
imageUrl: "/assets/articles/14-how-to-solve-cors-problems-using-vite-proxy/cover-image.png"
imageAlt: "A logo do vite com uma cara neutra dizendo 'This is fine' enquanto o casa está pegando fogo (representando problemas de CORS)"
legacyClaps: 0
---

# Como resolver problemas de CORS usando o proxy do Vite

##### Escrito · 16 de Jul, 2023 / Publicado · 12 de Oct, 2023 · 4 min - Pietro Bondioli

## Introdução

Se você é um desenvolvedor front-end, pode ter enfrentado problemas com Cross-Origin Resource Sharing (CORS) ao tentar fazer requisições para um servidor externo. Isso pode ser particularmente problemático ao desenvolver um front-end utilizando um serviço de backend remoto. O CORS é um recurso de segurança que restringe como recursos em uma página web podem ser solicitados de outro domínio fora do domínio de onde o primeiro recurso foi servido. No entanto, há uma maneira eficiente de resolver esses problemas usando o proxy do Vite.

Antes de mergulhar na solução, incentivo você a ler meus artigos anteriores, [O que fazer quando o CORS impede o desenvolvimento: uma solução com Docker e Nginx](/pt-BR/articles/resolvendo-problemas-de-cors-com-docker-nginx) e [Guia Ilustrado CORS](/pt-BR/articles/guia-ilustrado-cors) para ter uma compreensão abrangente do CORS e de como ele pode representar problemas em certos cenários.

## Problemas de CORS com Desenvolvimento Front-End

Como um desenvolvedor front-end, você pode ter encontrado erros de CORS em algum momento. Quando você faz uma requisição de sua aplicação para um serviço de backend remoto residente em um domínio ou porta diferente, o navegador aplica a política de same-origin por razões de segurança. Essa política restringe a aplicação de fazer requisições a um domínio diferente do que ela originou.

Infelizmente, enquanto este mecanismo é uma medida de segurança necessária, ele pode atrapalhar o processo de desenvolvimento, especialmente em situações onde você precisa solicitar recursos de diferentes servidores.

## Resolvendo problemas de CORS Usando Proxy do Vite

O Vite oferece uma maneira de contornar esse problema usando seu mecanismo de proxy embutido. A opção de proxy permite definir rotas que irão contornar a política de CORS do navegador, encaminhando essas requisições para um servidor alvo.

Abaixo está um exemplo de como configurar o proxy do Vite para a sua aplicação. Note que só precisamos focar na configuração do proxy, e você pode definir o restante das opções conforme as necessidades do seu projeto.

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

Aqui, configuramos um proxy para a rota "/api". Todas as requisições feitas para "/api" de nossa aplicação serão redirecionadas para o servidor especificado em "env.VITE_API_REAL_URL".

## Um Exemplo de Implementação de Serviço

Para ilustrar como isso funciona em um cenário real, digamos que você tenha um serviço que busca dados do usuário de "/api/user". Sem um proxy, você pode enfrentar problemas de CORS. Mas, com a configuração do proxy Vite, a implementação do serviço pode parecer assim:

```js
import axios from "axios";

export default class UserService {
	static async getUserData() {
		return await axios.get("/api/user");
	}
}
```

Neste serviço, todas as requisições para "/api/user" são enviadas para o servidor proxy sem acionar a política de CORS, resolvendo assim nosso problema.

## Conclusão

O CORS é um recurso de segurança essencial, mas pode às vezes atrapalhar o processo de desenvolvimento front-end ao lidar com servers remotos. Felizmente, ferramentas de desenvolvimento como o Vite oferecem soluções de proxy para contornar essas restrições durante a fase de desenvolvimento.

Ao configurar corretamente um proxy na sua configuração do Vite, você pode superar problemas de CORS e agilizar seu processo de desenvolvimento. Apenas lembre-se de que essa solução é destinada ao ambiente de desenvolvimento, em produção é uma boa ideia configurar corretamente o CORS no seu servidor.

---

> _"A verdadeira felicidade é desfrutar o presente, sem uma dependência ansiosa do futuro, não nos divertirmos com esperanças ou medos, mas ficarmos satisfeitos com o que temos, o que é suficiente, pois quem assim é não quer nada. As maiores bênçãos da humanidade estão dentro de nós e ao nosso alcance. Um homem sábio está contente com sua sorte, seja ela qual for, sem desejar o que não tem." — Seneca_

---
