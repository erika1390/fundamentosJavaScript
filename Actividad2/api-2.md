# API de GitHub. Ejercicio 2. Claves del registro con fetch

## 1. Análisis de requerimientos

Al pulsar **Consultar claves**, la aplicación obtiene el registro público del usuario `1` y muestra solo los nombres de sus propiedades. Cada nombre aparece en una línea. Si una propiedad tiene un valor vacío o `null`, su clave también se muestra porque pertenece al registro.

| Tipo | Requerimiento |
| --- | --- |
| Entrada | Solicitud GET a [api.github.com/users/1](https://api.github.com/users/1). |
| Proceso | Usar `fetch`, verificar la respuesta HTTP, leer el JSON y extraer sus claves. |
| Salida | Nombres de las propiedades del registro o un mensaje si falla la consulta. |

## 2. Organización del proyecto

| Archivo o carpeta | Responsabilidad |
| --- | --- |
| [html/index.html](html/index.html) | Menú de la actividad y acceso al ejercicio. |
| [html/api-2.html](html/api-2.html) | Botón de consulta, estado y panel de claves. |
| [javascript/api-2.js](javascript/api-2.js) | Solicitud con `fetch`, validación y extracción de claves. |
| [css/estilos.css](css/estilos.css) | Estilos compartidos y presentación del resultado. |
| [capturas/api-2/](capturas/api-2/) | Capturas antes y después de consultar la API. |

## 3. Variables, condiciones y uso de fetch

| Variable | Uso |
| --- | --- |
| `url` | Dirección del recurso de GitHub. |
| `respuesta` | Objeto `Response` con el estado HTTP y el cuerpo. |
| `registro` | Objeto obtenido al interpretar el cuerpo como JSON. |
| `claves` | Arreglo con los nombres de las propiedades del registro. |
| `consultar`, `estado` y `salida` | Elementos de la página para iniciar la consulta, informar su estado y mostrar las claves. |

1. Al iniciar la consulta, se desactiva el botón y se limpia el resultado anterior.
2. `fetch(url)` realiza una solicitud GET y devuelve una promesa. `await` espera a que se obtenga la respuesta dentro del controlador asíncrono.
3. Se comprueba `respuesta.ok`. Una respuesta HTTP 404, por ejemplo, puede llegar normalmente a `fetch`, pero tiene `ok` en falso. En ese caso se informa el código HTTP y se termina el procesamiento.
4. `await respuesta.json()` lee e interpreta el cuerpo. La siguiente condición comprueba que el resultado sea un objeto JSON.
5. `Object.keys(registro)` obtiene las claves del objeto y `join` las separa con saltos de línea. La aplicación muestra ese texto mediante `textContent`.
6. `catch` atiende los errores de conexión o de lectura. `finally` vuelve a habilitar el botón en todos los casos.

## 4. Operaciones y ejemplo

Si el cuerpo contiene `{"login":"1","email":null,"bio":""}`, la aplicación muestra `login`, `email` y `bio`, cada una en su propia línea. Con el registro real se aplica la misma operación a todas las propiedades devueltas.

## 5. Pruebas de funcionamiento

| Caso | Resultado esperado |
| --- | --- |
| Respuesta HTTP 200 con un objeto | Se muestran todas las claves de primer nivel, una por línea. |
| Campos con valores vacíos o nulos | Se incluyen sus claves. |
| Respuesta HTTP 404 | Se informa el código y se oculta el listado. |
| Error de conexión o JSON inválido | Se muestra un mensaje y se habilita el botón para reintentar. |

## 6. Código fuente y ejecución

Abre el [ejercicio 2](html/api-2.html) en el navegador y pulsa **Consultar claves**. El [código fuente de la consulta](javascript/api-2.js) contiene el procesamiento completo.

![Pantalla antes de consultar GitHub](capturas/api-2/01-consulta.png)

![Claves del registro de GitHub, una por línea](capturas/api-2/02-claves.png)