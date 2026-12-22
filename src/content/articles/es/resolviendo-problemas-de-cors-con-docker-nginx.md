---
lang: "es"
translationKey: "clli7oj1p0000qo3syyewvknw"
containerName: "What to do when CORS prevents development: a solution with Docker and Nginx"
slug: "resolviendo-problemas-de-cors-con-docker-nginx"
category: "Tech"
title: "¿Qué hacer cuando CORS impide el desarrollo?: una solución con Docker y Nginx"
publishedAt: "2023-03-25T00:00:00Z"
lastModified: "2023-03-25T00:00:00Z"
authorName: "Pietro Bondioli"
excerpt: "Como desarrollador, a menudo me encuentro con esos tipos de problemas que nunca pensamos que serían un problema. Apuesto a que CORS ya te ha dado un dolor de cabeza en algún momento. En este artículo, intentaré explicar brevemente mi problema específico y cómo logré resolverlo."
imageUrl: "/assets/articles/2-solving-cors-problems-with-docker-nginx/cover-image.png"
imageAlt: "Un PC con la consola del navegador abierta, mostrando un error de CORS, y al lado un hombre con dolor de cabeza"
legacyClaps: 0
---

# ¿Qué hacer cuando CORS impide el desarrollo?: una solución con Docker y Nginx

##### 25 de marzo, 2023 · 8 min - Pietro Bondioli

## Introducción

Como desarrollador, a menudo me encuentro con esos tipos de problemas que nunca pensamos que serían un problema. Hace unos meses me encontré con el siguiente escenario:

-   Había una aplicación monolítica, y mi trabajo era básicamente desacoplar el frontend del backend.
-   Debido a que era un backend pesado (con varias aplicaciones necesarias para que el sistema funcionara correctamente), no era una opción ejecutar el backend en segundo plano mientras desarrollaba el frontend - en ese momento, la NASA aún no me había enviado una computadora.

Al principio, la solución parece simple, podemos simplemente apuntar todas las llamadas API al servidor remoto - aquí es donde surge la parte del problema no considerada: el mecanismo CORS (Cross-Origin Resource Sharing) no estaba configurado/habilitado en el backend, lo cual tiene mucho sentido, ya que era una aplicación monolítica no había necesidad.

Por lo tanto, necesitaba alguna forma de eliminar este impedimento de mi camino, preferiblemente sin tener que cambiar nada en el backend - ya que no era responsable del backend y los cambios en el backend suelen tener impactos más críticos en una aplicación. Afortunadamente, había una solución simple al problema, que implicaba a dos gigantes del desarrollo de software: Docker y Nginx.

En este artículo, intentaré explicar brevemente por qué ocurrió el problema y cuál fue la solución real. ¡Espero que lo disfrutes!

## ¿Qué es CORS?

Para entender qué es CORS, primero necesitamos entender qué es la política de mismo origen (Same-origin policy).

La política de mismo origen es una política de seguridad que impide que un sitio acceda a recursos de otro sitio/servidor sin permiso explícito. CORS (Cross-Origin Resource Sharing) es un mecanismo que existe en los navegadores web y sirve para configurar este permiso en el servidor. Al configurar CORS, le decimos a ciertas rutas que deben permitir que la solicitud ocurra si el origen de la solicitud es uno de los orígenes permitidos por el servidor.

Es importante recordar que habilitar CORS abre puertas que antes estaban cerradas, por lo que todos los pros y contras deben ser tenidos en cuenta. Si aún tienes alguna duda sobre el concepto básico de CORS, creé una [guía ilustrada](/articles/cors-illustrated-guide) que puede ayudarte.

## ¿Entonces, cómo resolví el problema?

Para resolver el problema de CORS, creé un contenedor Docker con un servidor Nginx que actuaba como un proxy inverso. Nginx es una herramienta de servidor web que se puede usar de varias formas posibles - quizás es una de las herramientas más útiles para aprender como desarrollador web. Finalmente, ¿cómo resolvió este servidor mi problema? El servidor Nginx fue configurado para reenviar todas las solicitudes al servidor remoto, y luego devolver las respuestas al front-end, y al mismo tiempo, también fue responsable de configurar/habilitar CORS, permitiendo que el front-end realizara llamadas a la API sin problemas.

## El código (probablemente te desplazaste directamente aquí)

El código a continuación se refiere al archivo de configuración de Nginx, debe llamarse default.conf.template y colocarse en una carpeta llamada templates:

```nginx
    server {
        listen 80;

        location / {
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;

            if ($request_method = 'OPTIONS') {
                return 204;
            }

            add_header 'Access-Control-Allow-Origin' '*';
            add_header 'Access-Control-Allow-Credentials' 'true';
            add_header 'Access-Control-Allow-Methods' '*';
            add_header 'Access-Control-Allow-Headers' '*';

            rewrite /(.*) /$1 break;

            proxy_pass http://backend:3000;
        }
    }
```

Necesitarás hacer referencia a la carpeta templates en tu archivo docker-compose.yaml:

```yaml
services:
    cors_proxy:
        container_name: cors_proxy
        image: nginx
        env_file:
            - .env
        volumes:
            - ./templates:/etc/nginx/templates
        restart: on-failure
        ports:
            - "${EXPOSED_PORT}:80"
```

Finalmente, crea un archivo .env junto a tu archivo docker-compose.yaml:

```txt
    REMOTE_HOST=#{REMOTE_HOST}
    EXPOSED_PORT=#{EXPOSED_PORT}
```

Reemplaza los valores:

-   #{REMOTE_HOST} → URL del servidor remoto
-   #{EXPOSED_PORT} → puerto que se expondrá en tu máquina local

Si aún tienes dudas, creé un [repositorio](https://github.com/bondiolipietro/cors-proxy-nginx-server) en Github con todo el código. También creé un [repositorio](https://github.com/bondiolipietro/docker-nginx-reverse-proxy-example) simulando cada punto del entorno descrito en este artículo - el frontend y nginx en localhost, y un servidor remoto.

## Conclusión

Hemos visto cómo los problemas "exóticos" que surgen en nuestro día a día pueden resolverse con herramientas simples pero poderosas como Docker y Nginx. Espero que hayas aprendido algo de este artículo y que sea útil para alguien algún día.

---

> _"La felicidad de tu vida depende de la calidad de tus pensamientos." — Marcus Aurelius_

---
