# API de GitHub. Ejercicio 1. Registro completo con XHR

## 1. Análisis de requerimientos

La aplicación consulta el perfil público cuyo nombre de usuario es `1` mediante la URL indicada. Al pulsar **Consultar registro**, envía una solicitud HTTP GET asíncrona y muestra todas las propiedades devueltas, incluidos campos vacíos y valores `null`.

| Tipo | Requerimiento |
| --- | --- |
| Entrada | Solicitud GET a [api.github.com/users/1](https://api.github.com/users/1). |
| Proceso | Enviar la solicitud con `XMLHttpRequest`, comprobar el estado HTTP y leer el JSON. |
| Salida | Mostrar el registro completo con indentación o informar de un error HTTP, de conexión o de tiempo de espera. |

La ruta usa el nombre de usuario `1`. GitHub tiene una ruta distinta para consultar una cuenta por su identificador numérico. [Referencia de la API de usuarios de GitHub](https://docs.github.com/en/rest/users/users)

## 2. Organización del proyecto

| Archivo o carpeta | Responsabilidad |
| --- | --- |
| [html/index.html](html/index.html) | Menú de la actividad. |
| [html/api-1.html](html/api-1.html) | Botón, estado de la consulta y bloque para el JSON. |
| [javascript/api-1.js](javascript/api-1.js) | Configuración de XHR, manejo de eventos y presentación del registro. |
| [css/estilos.css](css/estilos.css) | Estilos compartidos y formato visual del resultado. |
| [capturas/api-1/](capturas/api-1/) | Pantallas de ejecución. |

## 3. Variables, condiciones y eventos

| Variable | Uso |
| --- | --- |
| `url` | Guarda la dirección del recurso público. |
| `xhr` | Instancia que prepara y ejecuta cada solicitud. |
| `consultar` | Botón que inicia la consulta y se desactiva mientras está en curso. |
| `estado` | Elemento que anuncia el progreso o el resultado de la solicitud. |
| `registro` | Bloque que muestra el JSON completo. |

1. Se crea una instancia de `XMLHttpRequest` por cada clic. `open("GET", url, true)` configura el método, la dirección y el modo asíncrono.
2. Se fija `responseType = "json"` para que el navegador interprete el cuerpo como JSON. `timeout = 15000` da hasta 15 segundos a la solicitud.
3. Se registran los eventos antes de ejecutar `send()`. Como la consulta es GET, `send()` se llama sin cuerpo.
4. El evento `load` comprueba `xhr.status`, porque también puede dispararse si el servidor devuelve un error HTTP. Si el estado es 200 y hay un registro JSON, se presenta `xhr.response`.
5. Los eventos `error` y `timeout` muestran mensajes distintos. `loadend` vuelve a habilitar el botón al finalizar.

## 4. Operaciones y ejemplo

`JSON.stringify(xhr.response, null, 2)` convierte el objeto en texto con dos espacios de indentación. El segundo argumento, `null`, deja todas las propiedades en el resultado. El texto se asigna mediante `textContent` a un elemento `pre`, que conserva la indentación y los saltos de línea.

## 5. Pruebas de funcionamiento

| Caso | Resultado esperado |
| --- | --- |
| Respuesta HTTP 200 con JSON | Se muestran todas las propiedades del registro. |
| Respuesta HTTP 403 o 404 | Se muestra el código HTTP y el bloque JSON permanece oculto. |
| Error de conexión | Se muestra un mensaje de conexión. |
| Tiempo de espera | Se informa que la consulta superó los 15 segundos. |

## 6. Código fuente y ejecución

Abre el [ejercicio](html/api-1.html) en un navegador con conexión a Internet y pulsa **Consultar registro**. La lógica está en el [código fuente de la solicitud XHR](javascript/api-1.js).

![Pantalla antes de consultar GitHub](capturas/api-1/01-consulta.png)

![Registro JSON devuelto por GitHub](capturas/api-1/02-registro.png)