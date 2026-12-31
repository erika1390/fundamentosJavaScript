# Ejercicio 2. Valores únicos del arreglo

## 1. Análisis de requerimientos

El usuario define el arreglo en una caja de texto. Puede elegir cuántos enteros escribir y qué valores usar. La aplicación acepta negativos, ceros y repetidos. Considera único un valor cuya frecuencia es exactamente uno.

| Tipo | Requerimiento |
| --- | --- |
| Entrada | Uno o más enteros seguros de JavaScript separados por comas. Se admiten espacios alrededor de cada valor. |
| Validación | Mostrar un mensaje si el campo está vacío, hay un elemento vacío o un valor es inválido. |
| Proceso | Contar las apariciones de cada número e identificar los que aparecen exactamente una vez. |
| Salida | Mostrar el listado en el orden del arreglo. Si está vacío, indicar que ningún valor aparece una sola vez. |

## 2. Organización del proyecto

| Archivo o carpeta | Responsabilidad |
| --- | --- |
| [html/index.html](html/index.html) | Menú de la actividad y acceso al ejercicio. |
| [html/arreglos-2.html](html/arreglos-2.html) | Formulario, mensaje de validación y listado de resultados. |
| [javascript/arreglos-2.js](javascript/arreglos-2.js) | Validación, conteo y actualización del listado. |
| [css/estilos.css](css/estilos.css) | Estilos compartidos de la actividad. |
| [capturas/arreglos-2/](capturas/arreglos-2/) | Pantallas de ejecución del ejercicio. |

## 3. Variables e instrucciones condicionales

| Variable | Uso |
| --- | --- |
| `partes` | Fragmentos ingresados, separados por comas y sin espacios en los extremos. |
| `numeros` | Arreglo de enteros creado al convertir los fragmentos. |
| `frecuencias` | Objeto `Map` que asocia cada entero con su cantidad de apariciones. |
| `numero` y `frecuencia` | Valor y conteo que se consultan durante los recorridos. |
| `unicos` | Arreglo de salida con los números que aparecen una vez. |

La primera condición comprueba que cada fragmento tenga dígitos enteros, con signo opcional, y que la conversión esté dentro del rango seguro de JavaScript. Si algún fragmento falla, el formulario muestra el mensaje de validación y termina antes de llamar a la función de conteo.

El primer ciclo `for...of` recorre el arreglo. Si `frecuencias.has(numero)` indica que el número ya existe en el mapa, incrementa su frecuencia. En caso contrario, crea la entrada con frecuencia 1. El segundo ciclo recorre las entradas del mapa y agrega el número al resultado únicamente cuando `frecuencia === 1`. Como `Map` conserva el orden de inserción, el listado conserva el orden de aparición de los valores.

## 4. Operaciones y ejemplo de cálculo

Para el arreglo `[4, -2, 4, 7, 0, -2, 9]`, el primer recorrido produce estas frecuencias.

| Número | Apariciones | Se incluye |
| ---: | ---: | --- |
| 4 | 2 | No |
| −2 | 2 | No |
| 7 | 1 | Sí |
| 0 | 1 | Sí |
| 9 | 1 | Sí |

El segundo recorrido produce `[7, 0, 9]`. La aplicación crea un elemento de lista por cada uno de esos valores.

## 5. Pruebas de funcionamiento

| Entrada | Resultado esperado |
| --- | --- |
| `4, -2, 4, 7, 0, -2, 9` | `[7, 0, 9]` |
| `3, -1, 0` | `[3, -1, 0]` |
| `5, 5, -2, -2` | Mensaje «Ningún valor aparece una sola vez». |
| `-8` | `[-8]` |
| `2, +2, 02, 1` | `[1]` |
| Campo vacío | Mensaje de validación. |
| `4,,7` | Mensaje de validación. |
| `4, 2.5` | Mensaje de validación. |

## 6. Código fuente y ejecución

Consulta el [HTML](html/arreglos-2.html), el [JavaScript](javascript/arreglos-2.js) y los [estilos](css/estilos.css).

1. Abre el [menú de Actividad 2](html/index.html).
2. En **Arreglos y matrices**, pulsa **Abrir Ejercicio 2**.
3. Ingresa los enteros separados por comas y pulsa **Mostrar valores únicos**.

**Pantalla inicial**

![Formulario para ingresar el arreglo](capturas/arreglos-2/01-arreglo.png)

**Valores únicos**

![Listado de valores únicos 7, 0 y 9](capturas/arreglos-2/02-valores-unicos.png)

**Arreglo sin valores únicos**

![Mensaje para un arreglo cuyos valores se repiten](capturas/arreglos-2/03-sin-valores-unicos.png)