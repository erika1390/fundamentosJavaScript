# Ejercicio 3. Combinar y ordenar dos arreglos

## 1. Análisis de requerimientos

El usuario escribe dos arreglos de números enteros en campos independientes. La aplicación combina ambos arreglos, ordena todos sus elementos de menor a mayor y muestra el tercero. Los arreglos pueden tener tamaños distintos. Si un valor aparece varias veces, cada aparición debe conservarse en el resultado.

| Tipo | Requerimiento |
| --- | --- |
| Entrada | Uno o más enteros seguros de JavaScript en cada campo, separados por comas. Se aceptan negativos, ceros y espacios alrededor de los valores. |
| Validación | Señalar cada campo vacío o inválido y enfocar el primero que deba corregirse. |
| Proceso | Concatenar los dos arreglos y ordenar la copia mediante inserción. |
| Salida | Mostrar el arreglo combinado en orden ascendente. Su tamaño debe ser la suma de los tamaños de los dos arreglos originales. |

## 2. Organización del proyecto

| Archivo o carpeta | Responsabilidad |
| --- | --- |
| [html/index.html](html/index.html) | Menú de la actividad y acceso al ejercicio. |
| [html/arreglos-3.html](html/arreglos-3.html) | Formulario, mensajes de validación y panel de resultados. |
| [javascript/arreglos-3.js](javascript/arreglos-3.js) | Lectura de entradas, combinación y ordenamiento. |
| [css/estilos.css](css/estilos.css) | Estilos compartidos y presentación del arreglo. |
| [capturas/arreglos-3/](capturas/arreglos-3/) | Pantallas de ejecución. |

## 3. Variables e instrucciones condicionales

| Variable | Uso |
| --- | --- |
| `partes` y `numeros` | Guardan los fragmentos de texto y los valores convertidos a enteros. |
| `primero` y `segundo` | Arreglos ingresados y validados. |
| `combinado` | Tercer arreglo, creado con `concat` para conservar los originales. |
| `indice` | Posición del siguiente elemento que se va a insertar. Empieza en 1 porque el primer elemento ya forma un tramo ordenado de longitud uno. |
| `numero` | Elemento que se guarda temporalmente mientras se desplazan los mayores. |
| `posicion` | Índice del vecino izquierdo que se compara con el número actual. |

La función `leerArreglo` separa el texto por comas, elimina los espacios de los extremos y convierte cada fragmento. Si un fragmento carece de dígitos enteros o su valor queda fuera del rango seguro, devuelve `null`. El formulario señala los campos correspondientes y solo combina los arreglos cuando ambos son válidos.

El ciclo `for` toma los elementos desde el segundo en adelante. En cada iteración, el ciclo `while` comprueba dos condiciones: debe quedar una posición a la izquierda y el valor de esa posición debe ser mayor que `numero`. Mientras ambas se cumplan, desplaza ese valor a la derecha. Cuando la condición deja de cumplirse, inserta `numero` en `posicion + 1`. La comparación estricta `>` deja en su sitio relativo a los valores iguales y conserva cada repetición.

## 4. Operaciones y ejemplo de cálculo

Para `[8, -2, 4, 8]` y `[5, 0, -2]`, la concatenación produce `[8, -2, 4, 8, 5, 0, -2]`. En cada paso crece el tramo ordenado de la izquierda.

| Elemento insertado | Tramo ya ordenado |
| ---: | --- |
| −2 | `[-2, 8]` |
| 4 | `[-2, 4, 8]` |
| 8 | `[-2, 4, 8, 8]` |
| 5 | `[-2, 4, 5, 8, 8]` |
| 0 | `[-2, 0, 4, 5, 8, 8]` |
| −2 | `[-2, -2, 0, 4, 5, 8, 8]` |

El resultado conserva los siete elementos de las entradas, incluida cada aparición de −2 y de 8.

## 5. Pruebas de funcionamiento

| Primer arreglo | Segundo arreglo | Resultado |
| --- | --- | --- |
| `8, -2, 4, 8` | `5, 0, -2` | `[-2, -2, 0, 4, 5, 8, 8]` |
| `10, 2` | `1` | `[1, 2, 10]` |
| `-1` | `-3, -2` | `[-3, -2, -1]` |
| `4` | `4` | `[4, 4]` |
| Campo vacío | `1, 2` | Mensaje debajo del primer arreglo. |
| `1, 2` | `3,,4` | Mensaje debajo del segundo arreglo. |

## 6. Código fuente y ejecución

Consulta el [HTML](html/arreglos-3.html), el [JavaScript](javascript/arreglos-3.js) y los [estilos](css/estilos.css).

1. Abre el [menú de Actividad 2](html/index.html).
2. En **Arreglos y matrices**, pulsa **Abrir Ejercicio 3**.
3. Escribe los enteros en ambos campos y pulsa **Combinar y ordenar**.

**Pantalla inicial**

![Formulario con dos cajas de texto](capturas/arreglos-3/01-arreglos.png)

**Resultado del ordenamiento**

![Siete valores combinados en orden numérico ascendente](capturas/arreglos-3/02-orden-ascendente.png)

**Validación del segundo arreglo**

![Mensaje por un elemento vacío en el segundo arreglo](capturas/arreglos-3/03-entrada-invalida.png)