# API de GitHub. Ejercicio 4. Cantidad de usuarios con async/await

## 1. Análisis de requerimientos

Al pulsar **Consultar cantidad**, la aplicación consulta el listado público de usuarios de GitHub. Cuenta los elementos del arreglo devuelto por esa solicitud. El resultado representa el tamaño de la página recibida.

| Tipo | Requerimiento |
| --- | --- |
| Entrada | Solicitud GET a [api.github.com/users](https://api.github.com/users). |
| Proceso | Esperar la respuesta con `await`, comprobar el estado HTTP, leer el JSON y obtener la longitud de su arreglo. |
| Salida | Mostrar únicamente el número de registros recibidos o un mensaje si falla la consulta. |

## 2. Organización del proyecto

| Archivo o carpeta | Responsabilidad |
| --- | --- |
| [html/index.html](html/index.html) | Menú de la actividad y acceso al ejercicio. |
| [html/api-4.html](html/api-4.html) | Botón de consulta, estado y salida numérica. |
| [javascript/api-4.js](javascript/api-4.js) | Rutina asíncrona, validaciones y conteo. |
| [css/estilos.css](css/estilos.css) | Estilos compartidos de la actividad. |
| [capturas/api-4/](capturas/api-4/) | Pantallas antes y después de consultar GitHub. |

## 3. Variables, condiciones y uso de async/await

| Variable | Uso |
| --- | --- |
| `url` | Dirección del listado público de usuarios. |
| `respuesta` | Objeto `Response` que contiene el estado HTTP y el cuerpo. |
| `registros` | Arreglo de usuarios obtenido al leer el JSON. |
| `cantidad` | Elemento de salida donde se muestra `registros.length`. |

1. El botón llama a `async function consultarCantidad()`. La declaración `async` permite usar `await` dentro de la función. Al iniciar se oculta el resultado anterior y se desactiva el botón.
2. `await fetch(url)` espera la resolución de la promesa con la respuesta HTTP. Mientras espera, la página puede seguir respondiendo a otras interacciones. Se comprueba `respuesta.ok` para detectar códigos HTTP de error.
3. `await respuesta.json()` espera a que se lea el cuerpo y se interprete como JSON. `Array.isArray(registros)` comprueba que pueda contarse como un arreglo de registros.
4. El código obtiene `registros.length` y lo escribe en el elemento de salida. Oculta el estado de carga para dejar visible únicamente el número en el panel.
5. Si alguna promesa se rechaza, `catch` informa del problema. El bloque `finally` habilita otra vez el botón al finalizar, incluso si la función sale por una validación.

## 4. Operaciones y ejemplo de cálculo

Para un cuerpo como `[{"id":1},{"id":2},{"id":3}]`, el arreglo contiene tres objetos y `registros.length` devuelve `3`. La misma operación devuelve `0` para un arreglo vacío. La rutina cuenta los objetos recibidos en una sola respuesta.

## 5. Pruebas de funcionamiento

| Caso | Resultado esperado |
| --- | --- |
| Respuesta HTTP 200 con un arreglo | Se muestra la longitud exacta del arreglo. |
| Respuesta con un arreglo vacío | Se muestra `0`. |
| Error HTTP | Se muestra el código HTTP y se oculta el número. |
| Error de conexión, JSON inválido o cuerpo con otra estructura | Se informa del error y el botón vuelve a habilitarse. |

## 6. Código fuente y ejecución

Abre el [ejercicio 4](html/api-4.html) en el navegador y pulsa **Consultar cantidad**. Consulta el [código fuente](javascript/api-4.js) para ver las dos operaciones esperadas con `await`.

![Pantalla antes de consultar el listado](capturas/api-4/01-consulta.png)

![Número de registros recibidos de GitHub](capturas/api-4/02-cantidad.png)