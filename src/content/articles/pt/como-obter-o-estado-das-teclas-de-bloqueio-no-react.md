---
lang: "pt"
translationKey: "clnnti1ej0000la080msmly3r"
containerName: "How to Get the State of 'Lock Keys' (Caps Lock, Num Lock, Scroll Lock) in React"
slug: "como-obter-o-estado-das-teclas-de-bloqueio-no-react"
category: "How-to's"
title: "Como obter o estado das \"Lock Keys\" (Caps Lock, Num Lock, Scroll Lock) no React"
publishedAt: "2023-10-12T23:42:00Z"
lastModified: "2023-10-12T23:42:00Z"
authorName: "Pietro Bondioli"
excerpt: "Neste artigo irei mostrar como obter o estado das \"Lock Keys\" (Caps Lock, Num Lock, Scroll Lock) no React - sem a necessidade de instalar nenhuma lib externa."
imageUrl: "/assets/articles/12-how-to-get-keylock-state-on-react/cover-image.png"
imageAlt: "O logo do react com uma cara de desconfiado olhando para as teclas de bloqueio (Caps Lock, Num Lock, Scroll Lock)"
legacyClaps: 0
---

# Como Obter o Estado das Teclas de Bloqueio (Caps Lock, Num Lock, Scroll Lock) no React

##### Escrito · 15 de Jul, 2023 / Publicado · 12 de Oct, 2023 · 4 min - Pietro Bondioli

No React, pode haver momentos em que você precisa saber o estado de determinadas teclas de bloqueio, como Caps Lock, Num Lock ou Scroll Lock. Essas informações podem ser úteis para exibir notificações ou fornecer pistas visuais aos usuários. Neste artigo, vou demonstrar como obter o estado dessas teclas de bloqueio no React sem a necessidade de instalar qualquer biblioteca externa.

## O Hook `useKeyLock`

Para realizar essa tarefa, podemos criar um hook personalizado no React chamado `useKeyLock`. Esse hook irá escutar o evento `keydown` na janela e atualizar o estado com base no status da tecla de bloqueio desejada. Aqui está a implementação do hook `useKeyLock`:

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

O hook `useKeyLock` recebe um parâmetro `targetKey`, que especifica a tecla de bloqueio que queremos monitorar. Ele retorna um valor booleano indicando se a tecla de bloqueio está atualmente ativa ou não.

## Exemplo de Uso

Agora vamos ver um exemplo de como usar o hook `useKeyLock` em um componente do React:

```js
import React from "react";
import { useKeyLock } from "./useKeyLock";

const LockKeyStatus = () => {
	const capsLock = useKeyLock("CapsLock");
	const numLock = useKeyLock("NumLock");
	const scrollLock = useKeyLock("ScrollLock");

	return (
		<div>
			<p>Caps Lock: {capsLock ? "Ligado" : "Desligado"}</p>
			<p>Num Lock: {numLock ? "Ligado" : "Desligado"}</p>
			<p>Scroll Lock: {scrollLock ? "Ligado" : "Desligado"}</p>
		</div>
	);
};

export default LockKeyStatus;
```

Neste exemplo, importamos o hook `useKeyLock` e o utilizamos para obter o estado de três teclas de bloqueio: Caps Lock, Num Lock e Scroll Lock. Em seguida, exibimos o estado atual de cada tecla de bloqueio no componente.

## Compreendendo os Usos do Hook `useKeyLock`

O hook `useKeyLock` pode ser útil em vários cenários. Aqui estão alguns exemplos:

1. **Indicação Visual**: Você pode usar o estado das teclas de bloqueio para fornecer pistas visuais ao usuário. Por exemplo, você pode exibir um ícone ou alterar o estilo de um componente quando uma tecla de bloqueio está ativa.

2. **Notificação**: Se uma tecla de bloqueio estiver ativa, você pode querer mostrar uma notificação ao usuário. Isso pode ser especialmente útil ao inserir informações sensíveis, como senhas, onde o estado da tecla Caps Lock pode afetar a entrada.

3. **Validação de Formulário**: Os estados das teclas de bloqueio podem ser usados para validação de formulários. Por exemplo, você pode exibir uma mensagem de erro se a tecla Caps Lock estiver ativa enquanto o usuário estiver digitando uma senha.

4. **Acessibilidade**: O estado das teclas de bloqueio pode contribuir para melhorar a acessibilidade. Você pode fornecer feedback auditivo ou visual para usuários que dependem de tecnologias assistivas quando uma tecla de bloqueio está ativada.

Ao aproveitar o hook `useKeyLock`, você pode incorporar facilmente essas funcionalidades em suas aplicações do React.

## Conclusão

Neste artigo, exploramos como obter o estado das teclas de bloqueio (Caps Lock, Num Lock, Scroll Lock) no React. Criamos um hook personalizado chamado `useKeyLock` que nos permite monitorar o status dessas teclas de bloqueio em um componente do React. Também discutimos vários casos de uso nos quais essa funcionalidade pode ser benéfica, como fornecer pistas visuais, notificações e melhorar a acessibilidade. Ao aproveitar esse hook, você pode aprimorar a experiência do usuário e adicionar recursos valiosos às suas aplicações do React.

---

> _"Pense nos seus muitos anos de procrastinação; como os deuses lhe concederam repetidamente mais períodos de graça, dos quais você não tirou proveito. É hora agora de compreender a natureza do universo a que você pertence, e daquela Força controladora da qual você é descendente; e entender que seu tempo tem um limite estabelecido. Use-o, então, para promover seu esclarecimento; ou ele se irá, e nunca mais estará ao seu alcance." — Marcus Aurelius_

---
