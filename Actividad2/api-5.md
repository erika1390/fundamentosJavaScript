# API de GitHub. Ejercicio 5. Búsqueda de un usuario por login

## 1. Análisis de requerimientos

El usuario escribe el login de una cuenta de GitHub. La aplicación consulta el perfil público mediante AJAX con `fetch` y `async/await`, verifica que corresponda al login solicitado y muestra los valores de su registro. Se usa la misma ruta del enunciado, [`/users/1`](https://api.github.com/users/1), con el login ingresado como último segmento.

## 2. Organización del proyecto

| Archivo o carpeta | Responsabilidad |
| --- | --- |
| [html/index.html](html/index.html) | Menú de la actividad. |
| [html/api-5.html](html/api-5.html) | Campo de login, botón, estado y panel de valores. |
| [javascript/api-5.js](javascript/api-5.js) | Validación, solicitud AJAX y extracción de valores. |
| [css/estilos.css](css/estilos.css) | Estilos compartidos de la actividad. |
| [capturas/api-5/](capturas/api-5/) | Pantallas del formulario dinámico. |

## 3. Variables, condiciones y uso de AJAX

1. Al enviar el formulario, se obtiene `login` del campo, se eliminan los espacios de los extremos y se convierte a minúsculas. Si el valor está vacío o su formato es inválido, se muestra un mensaje antes de consultar.
2. Se añade el login a la URL del recurso. `await fetch(url)` envía un GET asíncrono sin recargar la página. Durante la consulta se desactiva el botón y se bloquea temporalmente la edición del campo.
3. Con HTTP 404, `consultarUsuario` devuelve `null` y el formulario informa que no encontró el perfil. Para otros fallos HTTP se muestra el código.
4. Con una respuesta exitosa, `await respuesta.json()` lee el cuerpo. La rutina verifica que `registro.login` coincida con lo ingresado. Después aplica `Object.values(registro)` y muestra el arreglo JSON con los valores, incluidos los nulos y vacíos.
5. `catch` informa los errores de la consulta. `finally` vuelve a habilitar el botón y la edición del campo. Si se edita el login, se oculta el resultado anterior.

## 4. Operaciones y ejemplo

Al ingresar `mojodna` la solicitud va a [`/users/mojodna`](https://api.github.com/users/mojodna). Al ingresar `octocat`, va a [`/users/octocat`](https://api.github.com/users/octocat). Una vez validada la coincidencia, el registro se convierte a un arreglo de valores y se muestra con indentación.

## 5. Pruebas de funcionamiento

| Caso | Resultado esperado |
| --- | --- |
| `mojodna` u `octocat` | Se muestran los valores del perfil público correspondiente. |
| Campo vacío o entrada con espacios internos | Se pide un login válido. |
| Respuesta HTTP 404 | Se informa que el perfil público no fue encontrado. |
| Respuesta con otro login | Se informa la diferencia y el panel de valores queda oculto. |

## 6. Código fuente y ejecución

Abre el [ejercicio 5](html/api-5.html), escribe un login y pulsa **Buscar usuario**. Consulta el [código fuente](javascript/api-5.js) para seguir la solicitud y la verificación del perfil.

![Formulario para escribir el login que se desea consultar](capturas/api-5/03-formulario-login.png)

![Valores del perfil del login ingresado](capturas/api-5/04-perfil-octocat.png)