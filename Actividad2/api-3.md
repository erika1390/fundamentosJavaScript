# API de GitHub. Ejercicio 3. Valores del registro con promesas

## 1. Análisis de requerimientos

Al pulsar **Consultar valores**, la aplicación obtiene el registro público del usuario `1` y muestra un arreglo con los valores de sus propiedades. Cada propiedad aporta un valor, incluso cuando está vacío, es `null` o coincide con el de otra propiedad.

| Tipo | Requerimiento |
| --- | --- |
| Entrada | Solicitud GET a [api.github.com/users/1](https://api.github.com/users/1). |
| Proceso | Encadenar promesas para consultar la API, validar la respuesta, leer el JSON y extraer sus valores. |
| Salida | Arreglo JSON de valores o mensaje de error de consulta. |

## 2. Organización del proyecto

| Archivo o carpeta | Responsabilidad |
| --- | --- |
| [html/index.html](html/index.html) | Menú de la actividad y acceso al ejercicio. |
| [html/api-3.html](html/api-3.html) | Botón de consulta, estado y panel de valores. |
| [javascript/api-3.js](javascript/api-3.js) | Cadena de promesas, validaciones y extracción de valores. |
| [css/estilos.css](css/estilos.css) | Estilos compartidos y presentación del arreglo JSON. |
| [capturas/api-3/](capturas/api-3/) | Pantallas antes y después de consultar GitHub. |

## 3. Variables, condiciones y uso de promesas

| Variable | Uso |
| --- | --- |
| `url` | Dirección del recurso público. |
| `respuesta` | Objeto `Response` que recibe el primer `then` cuando el servidor responde. |
| `registro` | Objeto JSON que recibe el segundo `then` cuando se termina de leer el cuerpo. |
| `valores` | Arreglo creado por `Object.values(registro)`. |
| `consultar`, `estado` y `salida` | Botón, mensaje de estado y bloque donde se imprime el arreglo. |

1. Al pulsar el botón se oculta el resultado anterior y se desactiva el botón mientras la consulta está en curso.
2. `fetch(url)` inicia un GET y devuelve una promesa. Si falla la conexión, el primer `catch` convierte el rechazo en un mensaje comprensible.
3. El primer `then` recibe la respuesta HTTP. Si `respuesta.ok` es falso, lanza un error con el código. Si es verdadero, devuelve la promesa de `respuesta.json()`. Devolverla hace que el siguiente `then` espere a que termine la lectura del cuerpo.
4. El segundo `then` verifica que el cuerpo sea un objeto y obtiene sus valores con `Object.values`. `JSON.stringify(valores, null, 2)` crea un arreglo JSON legible y mantiene los tipos de los valores.
5. Los errores llegan al `catch` final, que muestra su mensaje. `finally` habilita de nuevo el botón tanto en caso de éxito como de error.

## 4. Operaciones y ejemplo

Para un registro como `{"login":"1","email":null,"bio":"","site_admin":false}`, `Object.values` produce `["1", null, "", false]`. El arreglo conserva la cadena vacía, el valor nulo y el booleano, con sus tipos originales.

## 5. Pruebas de funcionamiento

| Caso | Resultado esperado |
| --- | --- |
| Respuesta HTTP 200 con el registro | El arreglo mostrado coincide con `Object.values` aplicado al JSON recibido. |
| Valores vacíos, nulos o repetidos | Se mantienen como elementos del arreglo. |
| Respuesta HTTP 404 | Se informa el código y el arreglo permanece oculto. |
| Error de conexión o JSON inválido | Se muestra un mensaje y se puede reintentar. |

## 6. Código fuente y ejecución

Abre el [ejercicio 3](html/api-3.html) en el navegador y pulsa **Consultar valores**. El [código fuente](javascript/api-3.js) contiene la cadena completa de promesas.

![Pantalla antes de consultar GitHub](capturas/api-3/01-consulta.png)

![Arreglo con los valores devueltos por GitHub](capturas/api-3/02-valores.png)