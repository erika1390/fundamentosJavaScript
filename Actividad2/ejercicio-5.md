# Ejercicio 5. Mínimos por posición en orden descendente

## 1. Análisis de requerimientos

El usuario define dos arreglos escribiendo enteros separados por comas en campos independientes. Ambos deben tener al menos un elemento y la misma cantidad de valores para que cada posición del primero tenga una correspondiente en el segundo.

| Tipo | Requerimiento |
| --- | --- |
| Entrada | Dos arreglos de enteros seguros de JavaScript. Se admiten negativos, ceros, valores repetidos y espacios alrededor de cada número. |
| Validación | Señalar los campos vacíos o con valores inválidos. Si la cantidad de elementos difiere, pedir que ambos arreglos tengan el mismo tamaño. |
| Proceso | Comparar los arreglos posición por posición, guardar el menor de cada par y ordenar los mínimos de mayor a menor. |
| Salida | Un tercer arreglo del mismo tamaño que las entradas, con una aparición por cada par comparado. |

## 2. Organización del proyecto

| Archivo o carpeta | Responsabilidad |
| --- | --- |
| [html/index.html](html/index.html) | Menú de la actividad. |
| [html/arreglos-5.html](html/arreglos-5.html) | Formulario de dos campos y panel de resultados. |
| [javascript/arreglos-5.js](javascript/arreglos-5.js) | Validación de entradas, selección de mínimos y ordenamiento. |
| [css/estilos.css](css/estilos.css) | Estilos compartidos de la actividad. |
| [capturas/arreglos-5/](capturas/arreglos-5/) | Pantallas de ejecución. |

## 3. Variables, condiciones y sentencias de repetición

| Variable | Uso |
| --- | --- |
| `partes` y `numeros` | Fragmentos de un campo y enteros obtenidos al convertirlos. |
| `primero` y `segundo` | Arreglos ingresados y validados. |
| `minimos` | Tercer arreglo, inicialmente vacío. |
| `indice` | Posición del par que se compara en el primer ciclo y del valor que se inserta en el segundo. |
| `menor` | Mínimo del par actual en el primer ciclo y valor que se está insertando en el segundo. |
| `posicion` | Índice del elemento a la izquierda que se compara durante la inserción. |

1. La función `leerArreglo` separa cada campo por comas, quita los espacios y convierte los fragmentos. Si alguno no representa un entero seguro, el formulario muestra un error. La condición `primero.length !== segundo.length` impide comparar arreglos de tamaños distintos.
2. El primer ciclo `for` recorre los índices desde cero. En cada vuelta, `Math.min` selecciona el menor entre `primero[indice]` y `segundo[indice]`. Luego `push` lo agrega al tercer arreglo. Si los valores son iguales, se agrega ese valor una vez para esa posición.
3. El segundo ciclo `for` ordena por inserción. Empieza en el índice 1 porque el primer elemento ya forma un tramo ordenado. El ciclo `while` desplaza a la derecha los valores situados a la izquierda que sean menores que el valor actual. Cuando llega al inicio o encuentra un valor mayor o igual, inserta el valor actual en `posicion + 1`. Así, los mayores quedan al principio.
4. El formulario muestra el tercer arreglo. Los ciclos solo escriben en `minimos`, por lo que los arreglos de entrada conservan su orden.

## 4. Operaciones y ejemplo de cálculo

Con `[8, -2, 4, 8]` y `[5, 0, -2, 8]`, el primer recorrido realiza estas comparaciones.

| Índice | Primer arreglo | Segundo arreglo | Menor |
| ---: | ---: | ---: | ---: |
| 0 | 8 | 5 | 5 |
| 1 | −2 | 0 | −2 |
| 2 | 4 | −2 | −2 |
| 3 | 8 | 8 | 8 |

El arreglo intermedio es `[5, -2, -2, 8]`. Los dos −2 ya están en orden con respecto al 5. Al insertar el 8, se desplazan los dos −2 y el 5 hacia la derecha. El resultado es **`[8, 5, -2, -2]`**.

## 5. Pruebas de funcionamiento

| Primer arreglo | Segundo arreglo | Resultado |
| --- | --- | --- |
| `8, -2, 4, 8` | `5, 0, -2, 8` | `[8, 5, -2, -2]` |
| `1, 8` | `7, 2` | `[2, 1]` |
| `-1, -3` | `-2, -5` | `[-2, -5]` |
| `0` | `0` | `[0]` |
| `1, 2` | `3` | Mensaje de tamaños distintos. |
| Campo vacío | `3` | Mensaje debajo del primer campo. |
| `1, 2` | `3,,4` | Mensaje debajo del segundo campo. |

## 6. Código fuente y ejecución

Consulta el [HTML del formulario](html/arreglos-5.html), el [JavaScript del cálculo](javascript/arreglos-5.js) y los [estilos](css/estilos.css).

1. Abre el [menú de Actividad 2](html/index.html).
2. En **Arreglos y matrices**, pulsa **Abrir Ejercicio 5**.
3. Escribe dos arreglos del mismo tamaño y pulsa **Calcular mínimos**.

**Pantalla inicial**

![Formulario con dos campos para enteros](capturas/arreglos-5/01-arreglos.png)

**Mínimos ordenados**

![Resultado con los mínimos 8, 5, −2 y −2 en orden descendente](capturas/arreglos-5/02-minimos.png)

**Validación de tamaños distintos**

![Mensaje cuando los arreglos tienen distinta cantidad de elementos](capturas/arreglos-5/03-tamanos-distintos.png)