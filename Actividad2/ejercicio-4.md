# Ejercicio 4. Moda de un arreglo

## 1. Análisis de requerimientos

El usuario define el arreglo en una caja de texto. La aplicación cuenta las apariciones de cada entero y muestra el valor que más se repite, junto con su frecuencia. Si varios valores empatan en la frecuencia máxima y aparecen al menos dos veces, muestra todas las modas en su orden de aparición. Según el criterio de repetición del ejercicio, cuando cada valor aparece una sola vez se informa que no hay moda.

| Tipo | Requerimiento |
| --- | --- |
| Entrada | Uno o más enteros seguros de JavaScript separados por comas. Se admiten negativos, cero y espacios alrededor de los valores. |
| Validación | Mostrar un mensaje si el campo está vacío, hay elementos vacíos o se ingresan valores inválidos. |
| Proceso | Contar las apariciones y comparar las frecuencias para identificar el máximo. |
| Salida | Mostrar la moda o las modas y su frecuencia, o indicar que ningún valor se repite. |

## 2. Organización del proyecto

| Archivo o carpeta | Responsabilidad |
| --- | --- |
| [html/index.html](html/index.html) | Menú de la actividad y acceso al ejercicio. |
| [html/arreglos-4.html](html/arreglos-4.html) | Formulario, validación visible y panel de resultados. |
| [javascript/arreglos-4.js](javascript/arreglos-4.js) | Validación, conteo, selección de modas y actualización de la página. |
| [css/estilos.css](css/estilos.css) | Estilos compartidos de la actividad. |
| [capturas/arreglos-4/](capturas/arreglos-4/) | Pantallas de ejecución. |

## 3. Variables, sentencias de repetición y condiciones

| Variable | Uso |
| --- | --- |
| `partes` y `numeros` | Fragmentos de texto y arreglo de enteros obtenido al convertirlos. |
| `frecuencias` | Mapa que guarda cada entero y la cantidad de veces que aparece. |
| `numero` | Valor que se visita durante cada recorrido. |
| `frecuencia` | Conteo del valor actual en el segundo recorrido. |
| `frecuenciaMaxima` | Mayor frecuencia encontrada. Empieza en 1 porque se requiere una repetición. |
| `modas` | Arreglo de candidatos con la frecuencia máxima. Empieza vacío. |

1. El formulario separa el texto por comas, elimina los espacios de los extremos y convierte los fragmentos. Si un fragmento no representa un entero seguro, muestra un mensaje antes de calcular.
2. El primer ciclo `for...of` visita cada elemento del arreglo. Busca su frecuencia anterior en el mapa, usa cero cuando es la primera aparición y guarda el conteo incrementado en uno.
3. El segundo ciclo `for...of` recorre los pares de número y frecuencia. Si encuentra una frecuencia mayor, actualiza `frecuenciaMaxima` y reemplaza los candidatos por ese número. Si la frecuencia iguala el máximo y es mayor que uno, agrega el número a `modas`.
4. Al terminar el segundo recorrido, el formulario comprueba si quedaron candidatos. Muestra un mensaje cuando el arreglo de modas está vacío y, en los demás casos, presenta las modas y su frecuencia.

## 4. Operaciones y ejemplo de cálculo

En el arreglo `[4, -2, 4, 7, 4, -2]`, el primer ciclo obtiene las siguientes frecuencias.

| Número | Frecuencia | Decisión en el segundo recorrido |
| ---: | ---: | --- |
| 4 | 3 | Supera el máximo inicial de 1. El nuevo máximo es 3 y la candidata es 4. |
| −2 | 2 | Su frecuencia es menor que 3. |
| 7 | 1 | Su frecuencia es menor que 3. |

El resultado es **moda 4**, con una frecuencia de **3 apariciones**. En `[2, -1, 2, -1, 0]`, tanto 2 como −1 aparecen dos veces. Como comparten la frecuencia más alta, ambos se muestran como modas.

## 5. Pruebas de funcionamiento

| Entrada | Resultado |
| --- | --- |
| `4, -2, 4, 7, 4, -2` | Moda 4, frecuencia 3. |
| `2, -1, 2, -1, 0` | Modas 2 y −1, frecuencia 2 cada una. |
| `5, 5, 0, 0, 0` | Moda 0, frecuencia 3. |
| `4, -2, 7` | No hay moda. |
| `8` | No hay moda. |
| Campo vacío | Mensaje de validación. |
| `2,,4` | Mensaje de validación. |
| `2, 3.5` | Mensaje de validación. |

## 6. Código fuente y ejecución

Consulta el [HTML del formulario](html/arreglos-4.html), el [JavaScript del cálculo](javascript/arreglos-4.js) y los [estilos](css/estilos.css).

1. Abre el [menú de Actividad 2](html/index.html).
2. En **Arreglos y matrices**, pulsa **Abrir Ejercicio 4**.
3. Escribe los enteros separados por comas y pulsa **Calcular moda**.

**Pantalla inicial**

![Formulario de cálculo de la moda](capturas/arreglos-4/01-arreglo.png)

**Moda única**

![La moda es 4 y aparece tres veces](capturas/arreglos-4/02-moda.png)

**Empate**

![Las modas son 2 y −1 y aparecen dos veces cada una](capturas/arreglos-4/03-empate.png)

**Arreglo sin moda**

![Mensaje cuando ningún valor se repite](capturas/arreglos-4/04-sin-moda.png)