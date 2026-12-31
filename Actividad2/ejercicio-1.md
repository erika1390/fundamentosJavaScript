# Ejercicio 1. Mayor, menor y promedio de un arreglo

## 1. Análisis de requerimientos

El usuario escribe uno o más números enteros separados por comas en una caja de texto. Puede incluir espacios alrededor de los números, valores negativos, ceros y valores repetidos. La cantidad de elementos depende de lo que ingrese.

| Tipo | Requerimiento |
| --- | --- |
| Entrada | Cada valor debe ser un entero seguro de JavaScript, entre −9.007.199.254.740.991 y 9.007.199.254.740.991. |
| Validación | Si el campo está vacío, hay un elemento vacío o algún valor es inválido, se muestra un mensaje en el formulario. |
| Proceso | Recorrer el arreglo, comparar sus elementos y acumular la suma. |
| Salida | Mostrar el mayor, el menor y la media aritmética. El promedio se presenta con un máximo de dos decimales. |

## 2. Organización del proyecto

| Archivo o carpeta | Responsabilidad |
| --- | --- |
| [html/index.html](html/index.html) | Menú de la actividad y acceso al ejercicio. |
| [html/arreglos-1.html](html/arreglos-1.html) | Define el formulario, el mensaje de validación y el panel de resultados. |
| [css/estilos.css](css/estilos.css) | Aplica los estilos compartidos y adapta el panel al tamaño de la pantalla. |
| [javascript/arreglos-1.js](javascript/arreglos-1.js) | Valida el texto, calcula las estadísticas y actualiza el panel. |
| [capturas/arreglos-1/](capturas/arreglos-1/) | Guarda las pantallas antes y después del cálculo. |

## 3. Variables e instrucciones condicionales

| Variable | Uso |
| --- | --- |
| `partes` | Guarda los fragmentos de texto separados por comas, con los espacios de los extremos eliminados. |
| `numeros` | Guarda los fragmentos convertidos a números y se pasa a la función `calcularEstadisticas`. |
| `valores` | Parámetro que recibe el arreglo validado. |
| `numero` | Entero actual en cada iteración del ciclo `for...of`. |
| `mayor` y `menor` | Guardan los extremos encontrados. Empiezan con el primer elemento del arreglo. |
| `suma` | Acumula los valores. Usa `BigInt` para mantener la suma entera aun cuando supere el rango seguro de `Number`. |
| `cantidad` y `promedio` | Representan el número de elementos y la media aritmética calculada. |

El formulario primero comprueba que cada fragmento tenga dígitos enteros, con signo opcional, y que su valor esté en el rango admitido. Si alguna comprobación falla, muestra el mensaje, enfoca el campo y termina el envío antes de calcular.

El ciclo `for...of` visita cada elemento una vez. Si `numero > mayor`, actualiza `mayor`. Si `numero < menor`, actualiza `menor`. La suma se actualiza en cada iteración. Inicializar ambos extremos con el primer elemento permite obtener resultados correctos con arreglos formados solo por negativos o solo por positivos.

## 4. Operaciones y ejemplo de cálculo

Para la entrada `18, -7, 12, 4, 25, 0, -3, 10`, el programa comienza con mayor y menor iguales a 18 y suma igual a 0. Estos son los valores al terminar cada iteración.

| Entero procesado | Mayor | Menor | Suma |
| ---: | ---: | ---: | ---: |
| 18 | 18 | 18 | 18 |
| −7 | 18 | −7 | 11 |
| 12 | 18 | −7 | 23 |
| 4 | 18 | −7 | 27 |
| 25 | 25 | −7 | 52 |
| 0 | 25 | −7 | 52 |
| −3 | 25 | −7 | 49 |
| 10 | 25 | −7 | 59 |

El promedio es la suma dividida entre el número de elementos. Con la suma entera, el código obtiene el cociente y añade el residuo dividido entre la cantidad. En este ejemplo, 59 ÷ 8 = 7 + 3 ÷ 8 = 7,375. El formato colombiano redondea el valor mostrado a **7,38**.

## 5. Pruebas de funcionamiento

| Entrada | Mayor | Menor | Promedio mostrado o respuesta |
| --- | ---: | ---: | --- |
| `18, -7, 12, 4, 25, 0, -3, 10` | 25 | −7 | 7,38 |
| `-9, -1, -5` | −1 | −9 | −5 |
| `8` | 8 | 8 | 8 |
| `0, 0, 1` | 1 | 0 | 0,33 |
| Campo vacío | — | — | Mensaje de validación |
| `2,,4` | — | — | Mensaje de validación |
| `2, 3.5` | — | — | Mensaje de validación |
| `9007199254740992` | — | — | Mensaje de validación |

Si se modifica la entrada después de un cálculo, el panel oculta los resultados anteriores hasta que se envíen los nuevos valores.

## 6. Código fuente y ejecución

Consulta el [HTML del formulario](html/arreglos-1.html), el [JavaScript del cálculo](javascript/arreglos-1.js) y los [estilos](css/estilos.css).

1. Abre el [menú de Actividad 2](html/index.html) en el navegador.
2. En **Arreglos y matrices**, pulsa **Abrir Ejercicio 1**.
3. Escribe los enteros separados por comas y pulsa **Calcular resultados**.

**Pantalla antes del cálculo**

![Caja de texto lista para ingresar el arreglo](capturas/arreglos-1/01-arreglo.png)

**Pantalla después del cálculo**

![Resultado con mayor 25, menor −7 y promedio 7,38](capturas/arreglos-1/02-resultados.png)