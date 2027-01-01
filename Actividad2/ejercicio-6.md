# Ejercicio 6. Diagonal principal de una matriz cuadrada impar

## 1. Análisis de requerimientos

El usuario elige primero un tamaño impar entre 1 y 25. La aplicación usa ese tamaño para las filas y las columnas y genera una caja para cada valor. Después de completar la cuadrícula con enteros, el usuario puede extraer la diagonal principal, que va de la esquina superior izquierda a la inferior derecha. El límite de 25 mantiene acotado el número de campos del formulario.

## 2. Organización del proyecto

| Archivo o carpeta | Responsabilidad |
| --- | --- |
| [html/index.html](html/index.html) | Menú de la actividad y acceso al ejercicio. |
| [html/arreglos-6.html](html/arreglos-6.html) | Formulario para elegir el tamaño impar, cuadrícula de entrada y panel de resultados. |
| [javascript/arreglos-6.js](javascript/arreglos-6.js) | Valida el tamaño, genera las celdas, comprueba los enteros y extrae la diagonal. |
| [css/estilos.css](css/estilos.css) | Estilos compartidos y presentación de la cuadrícula con desplazamiento horizontal. |
| [capturas/arreglos-6/](capturas/arreglos-6/) | Pantallas de selección del tamaño, entrada de valores y resultado. |

## 3. Variables, condiciones y sentencias de repetición

| Variable | Uso |
| --- | --- |
| `tamano` | Cantidad común de filas y columnas. |
| `celdas` | Arreglo bidimensional de cajas de texto, agrupadas por fila. |
| `fila` y `columna` | Índices que indican qué caja se está creando o leyendo. |
| `valores` y `matriz` | Enteros de una fila y arreglo bidimensional con todas las filas. |
| `indice` y `diagonal` | Índice común de fila y columna y arreglo de salida. |

1. El formulario verifica que `tamano` sea un entero del rango admitido y que `tamano % 2` sea distinto de cero.
2. Dos ciclos `for` anidados crean las cajas. Por cada fila, el ciclo interno crea exactamente `tamano` columnas. La estructura cuadrada queda definida en este paso.
3. Dos ciclos `for...of` leen las filas y sus celdas. Cada valor debe contener un entero seguro de JavaScript. Si una caja está vacía o tiene un valor inválido, se señala su fila y columna y se detiene el cálculo.
4. Con la matriz validada, el ciclo de `extraerDiagonal` recorre una vez los índices. Agrega `matriz[indice][indice]` al arreglo de salida.
5. Si el usuario cambia el tamaño, la cuadrícula y el resultado se ocultan. Al generar de nuevo se solicitan los valores para el nuevo tamaño.

## 4. Operaciones y ejemplo de cálculo

| Fila | Columna 0 | Columna 1 | Columna 2 |
| ---: | ---: | ---: | ---: |
| 0 | **4** | −2 | 7 |
| 1 | 3 | **0** | 9 |
| 2 | 8 | 6 | **−5** |

El ciclo lee las posiciones `[0][0]`, `[1][1]` y `[2][2]`. La diagonal resultante es `[4, 0, -5]`.

## 5. Pruebas de funcionamiento

| Caso | Resultado esperado |
| --- | --- |
| Tamaño 3 y matriz del ejemplo | Nueve campos y diagonal `[4, 0, -5]`. |
| Tamaño 1 con el valor −8 | Un campo y diagonal `[-8]`. |
| Tamaño 5 | Veinticinco campos. |
| Tamaño par, vacío o fuera del rango | Mensaje de validación. |
| Celda vacía o con decimales | Mensaje con la fila y columna. |
| Cambio de tamaño después de calcular | Se ocultan la cuadrícula y el resultado previos. |

## 6. Código fuente y ejecución

Abre el [ejercicio 6](html/arreglos-6.html), elige el tamaño, pulsa **Generar matriz**, completa las cajas y pulsa **Extraer diagonal**. El [código fuente del cálculo](javascript/arreglos-6.js) incluye tanto la generación del formulario como la extracción.

![Selector del tamaño de la matriz](capturas/arreglos-6/04-tamano-impar.png)

![Cuadrícula generada para una matriz de 3 por 3](capturas/arreglos-6/05-cuadricula.png)

![Resultado de la diagonal principal](capturas/arreglos-6/06-diagonal-cuadricula.png)