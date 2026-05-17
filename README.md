# Proyecto Pizzería Mamma Mía! | Academia Desafío LATAM

Proyecto individual, separado por **Hitos**, para el módulo de **React** de la carrera **Desarrollador Front-End** de **Academia Desafío Latam**.

## Hito 8

En este Hito validaremos nuestros conocimientos de React Router II. Para lograrlo, necesitarás aplicar los conocimientos adquiridos hasta el momento.

Lee todo el documento antes de comenzar el desarrollo individual, para asegurarte de tener el máximo de puntaje y enfocar bien los esfuerzos.

Tiempo asociado: 2 horas cronológicas.

### Descripción

En este hito final vamos a implementar la autenticación real con el backend utilizando JWT. 

Para lo cual consumiremos las siguientes rutas del backend:

#### Auth:

```javascript
    POST /api/auth/login
    POST /api/auth/register
```

Body:

```javascript
    {
    "email": "test@example.com", 
    "password": "123123"
    }
```
#### Checkout & Profile:

Esta ruta requiere un token JWT en el header, el token se obtiene en el endpoint de Auth explicado en el item siguiente (JWT).

Además puedes enviar un carrito con los productos a comprar, esto es solo una simulación, no se guarda en la base de datos.

```javascript
    POST /api/checkouts
```
Body:

```javascript
    {
    "cart": [...]
    }
```

Endpoint para obtener el perfil del usuario autenticado. Necesitas enviar el token JWT en el header.

```javascript
    GET /api/auth/me
```

Para  obtener  el  token  JWT,  se  debe  hacer  una  petición a /api/auth/login o a /api/auth/register con el body correspondiente.

El token JWT se debe enviar en el header Authorization de la siguiente manera:

```javascript
    Authorization Bearer token_jwt
```

Ejemplo con fetch:

```javascript
    await fetch("http://localhost:5000/api/checkout", { 
        method: "POST",
        headers: {
            "Content-Type": "application/json", Authorization: `Bearer token_jwt`,
        },
        body: JSON.stringify({ 
            cart: carrito,
        }),
    });
```

### Requerimientos

1.	En el UserContext, implementa los métodos para hacer login y register, consumiendo las rutas /api/auth/login y /api/auth/register respectivamente. Estas rutas te devolverán un token JWT y un email que debes almacenar sus respectivos estados. (2 puntos)

2.	En el UserContext, implementa un método para hacer logout, este método debe eliminar el token y el email del estado. (1 punto)

3.	En el UserContext, implementa un método para obtener el perfil del usuario autenticado, consumiendo la ruta /api/auth/me. (1 punto)

4.	Tanto la página de Login como la de Register, deben implementar los métodos creados en UserContext para acceder al sistema. (2 puntos)

5.	En la página profile, muestra el email del usuario autenticado y un botón para cerrar sesión. (1 punto)

6.	El botón logout del navbar debe cerrar la sesión del usuario. (1 punto)

7.	En la página de Cart.jsx, implementa el método para enviar el carrito de compras al backend, consumiendo la ruta /api/checkouts. (1 punto)

8.	En la página de Cart.jsx, muestra un mensaje de éxito cuando se haya realizado la compra. (1 punto)


## Lenguajes utilizados

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)

## Herramientas utilizadas

[![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)](https://git-scm.com/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/)
[![NPM](https://img.shields.io/badge/NPM-CB3837?style=for-the-badge&logo=npm&logoColor=white)](https://www.npmjs.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

## 👨‍💻 Autor
Fernando González Díaz - Diseñador web / Desarrollador Front-End

----

*Proyecto desarrollado como parte del bootcamp Full Stack JavaScript de Desafío Latam - 2026*