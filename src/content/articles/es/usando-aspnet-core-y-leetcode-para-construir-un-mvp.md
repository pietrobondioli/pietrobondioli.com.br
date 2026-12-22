---
lang: "es"
translationKey: "clrzjx8mo0002jv082tt4ucfw"
containerName: "Using ASP.NET Core and LeetCode to Build an MVP"
slug: "usando-aspnet-core-y-leetcode-para-construir-un-mvp"
category: "Cases"
title: "Usando ASP.NET Core y LeetCode para Construir un MVP"
publishedAt: "2024-01-29T23:25:00Z"
lastModified: "2024-01-29T23:25:00Z"
authorName: "Pietro Bondioli"
excerpt: "En este artículo, profundizo en la travesía de desarrollar un MVP utilizando ASP.NET Core e integrando conceptos de LeetCode en aplicaciones del mundo real. Comenzando con una introducción a las necesidades del proyecto y los requisitos del cliente, navego a través de la organización estratégica de la solución, enfatizando la efectividad de .NET Core y la aplicación práctica de principios de estructura de datos y algoritmos aprendidos de LeetCode."
imageUrl: "/assets/articles/19-using-aspnet-core-and-leetcode-to-build-an-mvp/cover-image.jpg"
imageAlt: "La imagen muestra dos versiones musculosas de la mascota de Doge coin, cada una con un logo distintivo superpuesto en su cara. A la izquierda, el logo de .NET Core cubre la cara de la mascota, mientras que a la derecha, la cara está superpuesta con el logo del sitio web de LeetCode. Este juego visual sugiere que tanto .NET Core como LeetCode son herramientas robustas y poderosas para los desarrolladores."
legacyClaps: 0
---

# Usando ASP.NET Core y LeetCode para Construir un MVP

## Introducción

Hace unos meses, me asignaron desarrollar un proyecto MVP para un cliente. El objetivo era completar el proyecto en el menor tiempo posible y de la manera más ágil, enfocándonos en el objetivo principal, que era resolver el punto de dolor del cliente. Hasta ahora, nada fuera de lo común, solo más de lo mismo. Sin embargo, no estaría escribiendo este artículo si realmente ese fuera el caso. Al mismo tiempo, estaba revisando conceptos de estructuras de datos y había comenzado a practicar diariamente en LeetCode. Contrario a lo que muchos dicen, apliqué los conceptos aprendidos en un código real mucho antes de lo esperado. Entonces, en este artículo, no solo hablaré sobre LeetCode, sino también demostraré cómo y por qué .NET Core es una excelente opción para MVPs (trataré de no ser parcial, lo prometo. ~~Te amo, .NET Core~~).

## Antes de Empezar

Antes de discutir el proyecto en sí, me gustaría proporcionar algunas explicaciones y advertencias:

- LeetCode es un sitio web que contiene cientos de problemas de estructuras de datos y algoritmos. La idea es resolver estos problemas usando tu lenguaje de programación preferido y hacerlo diariamente. El sitio es gratuito y puedes acceder a él [aquí](https://leetcode.com/).
- Para revisar conceptos de estructuras de datos, vi el curso [The Last Algorithms Course You'll Need](https://frontendmasters.com/courses/algorithms/) de Primeagen (esto fue nuevo para mí, ya que generalmente no prefiero el formato de video cuando necesito aprender algo nuevo).
- [MVP](https://www.productplan.com/glossary/minimum-viable-product/) significa Producto Mínimo Viable, es decir, un producto con las características justas para satisfacer a los primeros clientes y proporcionar retroalimentación para el desarrollo futuro.

## El Proyecto

El proyecto en sí tenía un alcance bien definido. Los dolores y necesidades del cliente eran claros. Para dar una imagen más clara, proporcionaré algún contexto:

- El cliente tenía miles de asistentes, estructurados en una jerarquía que consistía en asistentes, gerentes, supervisores y colas de servicio.
- La solución estaba vinculada a un chatbot. La idea era manejar a los usuarios del cliente, dirigiendo a cada usuario a uno de los asistentes. Cada asistente tenía: un límite de usuarios que podía atender simultáneamente, un nivel de prioridad y un horario de trabajo.

Los requisitos eran:

- El chatbot debía ser capaz de dirigir a los usuarios a los asistentes basándose en el nivel de prioridad, las horas de trabajo y la cantidad de usuarios que el asistente ya había atendido.
- Además, la cantidad de servicios proporcionados bajo cada gerente siempre debía estar equilibrada. Independientemente de la cantidad de asistentes que cada gerente tuviera, la cantidad total de servicios de los asistentes bajo cada gerente debía ser la misma.
- Los supervisores y gerentes debían poder ver en tiempo real la cantidad de servicios proporcionados por cada asistente bajo ellos, además de poder ver/editar/eliminar los mismos.

## Entonces, ¿Cómo Se Organizó la Solución?

La solución inicialmente consistía en 4 servicios:

- ChatBot: Responsable de recibir mensajes de los usuarios, guiarlos a través de un flujo y dirigirlos a los asistentes (basado en la decisión de la API).
- API REST .NET Core: Responsable de procesar toda la lógica de colas, tomar decisiones y persistir datos.
- Base de datos: Responsable de persistir datos.
- Front-end: Responsable de mostrar los datos a los supervisores y gerentes.

### API REST .NET Core

Antes que nada, sé que tú, el desarrollador, estás ansioso por conocer la estructura del proyecto, herramientas y librerías utilizadas. Así que aquí está: la API fue desarrollada usando .NET Core y tiene una estructura inspirada por la Arquitectura Limpia. Consiste en una Solución con los siguientes proyectos:

- Api: Contiene los Controladores y configuraciones de la API (Autenticación, Autorización, Middlewares, etc.).
- Application: Contiene los DTOs (Objetos de Transferencia de Datos), Interfaces y la implementación de servicios que contienen la lógica empresarial.
- Application.UnitTests: Contiene las pruebas unitarias de la Application.
- Application.FunctionalTests: Contiene las pruebas funcionales de la Application.
- Services: Contiene servicios externos y las implementaciones de interfaces de infraestructura (por ejemplo, el servicio de envío de correos electrónicos, el contexto de la base de datos, etc.).
- Services.IntegrationTests: Contiene las pruebas de integración de los Services.
- Models: Contiene las entidades de la base de datos, modelos de datos y enumeraciones.

Las librerías utilizadas fueron en su mayoría del ecosistema de .NET Core, pero también se utilizaron algunas librerías de terceros:

- [EntityFrameworkCore](https://www.nuget.org/packages/Microsoft.EntityFrameworkCore): Para persistencia de datos.
- [MediatR](https://www.nuget.org/packages/MediatR): Para implementar el patrón mediador.
- [RedLock.net](https://github.com/samcook/RedLock.net): Para implementación de semáforo.
- [AutoMapper](https://www.nuget.org/packages/automapper/): Para mapeo de DTOs a entidades y viceversa.
- [FluentValidation](https://www.nuget.org/packages/FluentValidation): Para validación de DTOs.
- [RestEase](https://www.nuget.org/packages/RestEase): Para llamadas HTTP.
- [Swashbuckle](https://www.nuget.org/packages/Swashbuckle): Para documentación de la API.
- [xUnit](https://www.nuget.org/packages/xunit): Para pruebas unitarias.
- [Moq](https://www.nuget.org/packages/Moq): Para mocks.
- [FluentAssertions](https://www.nuget.org/packages/FluentAssertions): Para aserciones.
- [Serilog](https://serilog.net/): Para logging.

En cuanto a la autenticación, como la API servía para dos propósitos distintos (pero complementarios), se implementó con dos tipos diferentes de autenticación. Para las llamadas hechas únicamente por el chatbot (rutas de toma de decisiones), las rutas estaban protegidas por una clave de API y un gateway que filtra IPs. Para las llamadas hechas por el frontend, se usó JWT con tokens de actualización para dar a los usuarios acceso limitado a los datos según su cola/cargo.

### React y el Front-end

Como el frontend no es el foco de este artículo, solo mencionaré las tecnologías utilizadas para satisfacer tu curiosidad. Así que vamos, el frontend se construyó utilizando React y TypeScript, junto con varias librerías estándar en el ecosistema de React, como por ejemplo:

- [vite](https://vitejs.dev/): Un empaquetador extremadamente rápido y fácil de configurar.
- [tailwindCSS](https://tailwindcss.com/): Un framework de CSS que utiliza clases utilitarias.
- [axios](https://github.com/axios/axios): Un cliente HTTP.
- [react-router-dom](https://reactrouter.com/en/main): Una librería para manejo de rutas.
- [react-query](https://tanstack.com/query/latest/): Una librería para manejo de caché y llamadas HTTP (básicamente facilita la sincronización de datos entre el frontend y el backend).
- [react-hook-form](https://react-hook-form.com/): Una librería para manejar formularios.
- [zustand](https://github.com/pmndrs/zustand): Una librería para manejo de estados globales o locales, facilitando la comunicación entre componentes, y también la integración con APIs como localStorage y sessionStorage.
- [vitest](https://vitest.dev/): Una librería para pruebas unitarias.
- [cypress](https://www.cypress.io/): Una librería para pruebas de extremo a extremo.

### Base de Datos

Se utilizó una base de datos basada en SQL, y la elección se hizo teniendo en cuenta:

- La estructura de los datos estaba bien definida desde el principio y no cambiaría con frecuencia.
- El sistema estaba basado en transacciones, y no en consultas.
- La consistencia de los datos era crucial.

Por lo tanto, se eligió PostgreSQL como la base de datos que mejor se ajustaba al escenario y era la más familiar para el equipo.

## ¿Dónde Entra LeetCode?

Ahora que sabes cómo se organizó la solución, hablemos de LeetCode. ¿Cómo apliqué los conceptos aprendidos en LeetCode en un proyecto real? Para responder a esta pregunta, analicemos el problema que tenía:

- Teníamos una lista de agentes organizados en una estructura de prioridad (en este caso, en 2 niveles de prioridad: prioridad de los gerentes y, después de eso, la prioridad de los asistentes debajo de ellos).

Con esto en mente, al buscar estructuras de datos que se ajusten a este escenario, la primera que viene a la mente es la [Cola de Prioridad usando un Montículo Binario (Binary Heap)](https://www.geeksforgeeks.org/priority-queue-using-binary-heap/). El Montículo Binario es una estructura de datos que nos permite acceder al elemento de mayor prioridad en O(1), y también nos permite insertar y eliminar elementos en O(log n). En otras palabras, el Montículo Binario es una estructura de datos perfecta para este escenario.

Una vez establecido el camino a seguir, el siguiente paso fue implementar la estructura de Montículo de manera personalizada (para definir, por ejemplo, qué método define la prioridad de cada elemento) y también definir cómo se insertan y eliminan los elementos del Montículo. Note que teniendo las herramientas adecuadas a disposición, la solución se puede implementar de manera simple y rápida, considerando la eficiencia desde el principio.

## El Primer Problema: Múltiples Instancias y Llamadas Simultáneas a la Misma Cola

Con todo implementado y aparentemente funcionando, ahora es solo cuestión de probar y entregar, ¿verdad? Incorrecto. Como se mencionó al principio, el proyecto necesitaba ser escalable, y la API tenía que manejar múltiples instancias y llamadas simultáneas a la misma cola. Entonces, ¿cómo resolver este problema?

Primero, implementé un [semáforo (lock)](https://www.geeksforgeeks.org/semaphores-in-process-synchronization/) para evitar que se tomara más de una decisión al mismo tiempo y para evitar que se hicieran más de una llamada al mismo tiempo a la misma cola. Sin embargo, esto no fue suficiente, ya que todavía había dos problemas:

- El costo de memoria para mantener las estructuras de Montículo en memoria en todas las instancias sería alto.
- Aún sería necesario implementar un mecanismo de sincronización entre instancias para mantener los montículos actualizados en todas las instancias, generando re-trabajo y uso de computación innecesario.

Al final, para resolver este problema, se utilizó una base de datos Redis para almacenar de manera cruda el estado actual del montículo de cada cola, y también para almacenar el semáforo de cada cola. De esta manera, todas las instancias estaban sincronizadas, y el costo de memoria se redujo.

## Las Maravillas de .NET Core

Si prestaste mucha atención, podrías haber notado que el artículo prácticamente no habla sobre detalles de implementación, y esto fue intencional. La verdad es que .NET Core es una plataforma increíble para el desarrollo de aplicaciones porque nos proporciona a los desarrolladores una serie de herramientas completas, robustas y flexibles, fácilmente configurables (cof cof Java), y con una documentación increíble, que nos permiten desarrollar soluciones complejas y escalables usando un enfoque simple y eficiente.

- ¿Autenticación y Autorización? Se requirió 1 archivo para configurar el atributo que maneja la autenticación por clave, y 1 modelo en la base de datos + 20 líneas de configuración para configurar JWT.
- ¿Base de datos? Solo declarar las entidades de mi aplicación, agregar 5 líneas de configuración en el inicio y generar las migraciones, y ya era posible usar los repositorios y el contexto de la base de datos.
- ¿Caché? En unas pocas líneas, Redis estaba configurado y listo para usarse.
- ¿Logging? En 9 líneas, Serilog estaba configurado para registrar en el nivel correcto y en el servidor correcto.
- ¿Pruebas unitarias? Usando una base de datos en memoria y mocks, en pocas líneas, el proyecto ya contaba con las primeras pruebas unitarias y de integración, que iban desde la capa de servicios hasta la capa de controladores.

## Conclusión

Al final, el proyecto se entregó con éxito, y aprendí mucho de él.

Aquí hay algunas conclusiones que saqué del proyecto:

- LeetCode puede parecer aburrido e inútil, pero la verdad es que practicar algoritmos y estructuras de datos es algo que todo desarrollador debería hacer. Agrega una nueva perspectiva a nuestro trabajo y nos permite resolver problemas de manera más eficiente.
- .NET Core es una plataforma increíble para el desarrollo de aplicaciones.
- Tener las herramientas adecuadas a disposición y hacer buenas elecciones de tecnología es esencial para el éxito de un proyecto.

Espero que este artículo haya sido útil para ti. Si tienes alguna pregunta o comentario, no dudes en escribirme.
