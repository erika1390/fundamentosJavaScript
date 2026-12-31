# Desglose de pago para una tienda de abarrotes

Abre la [página inicial](html/index.html) en el navegador. El menú permite abrir el **ejercicio 1**, sobre el desglose de una compra, el **ejercicio 2**, sobre los [días de un mes](html/ejercicio-2.html), y el **ejercicio 3**, sobre [el mayor de tres números](html/ejercicio-3.html). Puedes regresar con **Todos los ejercicios**. El proyecto funciona localmente con HTML, CSS y JavaScript, sin instalar dependencias.

## Organización del proyecto

| Carpeta | Responsabilidad | Archivos |
| --- | --- | --- |
| `html/` | Estructura del sitio, navegación, formulario y resumen del pago | [Menú](html/index.html), [ejercicio 1](html/ejercicio-1.html) |
| `css/` | Tipografía, colores, distribución y adaptación a pantallas pequeñas | [Estilos compartidos](css/estilos.css) |
| `javascript/` | Lógica de cálculo e interacción con el formulario | [JavaScript del ejercicio 1](javascript/ejercicio-1.js) |

El JavaScript del ejercicio contiene las funciones de cálculo y el código que lee los campos y actualiza el HTML. La función `calcularCompra` recibe dos números y devuelve el porcentaje y los tres importes. Como esa función es independiente del formulario, se puede comprobar desde la consola del navegador, dentro del ejercicio, con `calcularCompra(25, 1000)`. Los tres importes devueltos están en centavos.

## 1. Análisis y requerimientos

La cantidad de unidades determina tanto el subtotal como el tramo de descuento. El precio unitario interviene en el subtotal. Se requiere una cantidad entera positiva y, para este ejercicio, se admite un precio positivo con hasta dos decimales. El símbolo $ identifica los importes y se usa el formato numérico de Colombia.

| Tipo | Dato | Regla |
| --- | --- | --- |
| Entrada | Unidades | Entero mayor o igual a 1 |
| Entrada | Precio unitario | Valor mayor o igual a 0,01, con hasta dos decimales |
| Salida | Subtotal | Unidades × precio unitario |
| Salida | Descuento | Subtotal × porcentaje ÷ 100, redondeado al centavo |
| Salida | Total a pagar | Subtotal − descuento |

## 2. Diseño del algoritmo

1. Leer los campos cuando se envía el formulario. Los atributos `required`, `min` y `step` permiten al navegador señalar campos vacíos y valores fuera de las reglas.
2. Convertir el precio a centavos enteros y multiplicarlo por las unidades. JavaScript comprueba que la cantidad y los importes estén en un rango que permita calcular con precisión.
3. Evaluar los umbrales de mayor a menor. La primera condición verdadera determina el porcentaje.
4. Calcular el importe del descuento en centavos, redondearlo al centavo más cercano y restarlo del subtotal.
5. Actualizar el resumen con los tres importes y el porcentaje aplicado. Al editar una entrada se limpia el resumen para que corresponda a los datos que se calculen después.

### Instrucciones condicionales

```js
function obtenerPorcentaje(unidades) {
  if (unidades > 100) {
    return 40;
  } else if (unidades >= 25) {
    return 20;
  } else if (unidades >= 10) {
    return 10;
  }
  return 0;
}
```

La comparación `> 100` empieza a aplicar el 40 % en 101. Cuando el programa llega a `>= 25`, ya sabe que la cantidad es como máximo 100. Si llega a `>= 10`, la cantidad es como máximo 24. El último `return` cubre las compras de 1 a 9 unidades. Por ejemplo, con 100 unidades la primera comparación da falso y la segunda da verdadero, así que se aplica el 20 %.

### Variables y cálculos

| Variable | Uso |
| --- | --- |
| `unidades` | Cantidad leída del formulario como número |
| `precioUnitario` | Precio leído del formulario |
| `precioEnCentavos` | Precio multiplicado por 100 y convertido a un entero |
| `subtotal` | Costo inicial en centavos |
| `porcentaje` | Tasa de descuento devuelta por `obtenerPorcentaje` |
| `centavosRestantes` | Parte del subtotal que queda después de retirar las unidades monetarias completas |
| `descuento` | Cantidad que se resta, en centavos |
| `total` | Valor final en centavos |

Estas variables se declaran con `const` porque cada una recibe un único valor por cálculo. El descuento se calcula por separado sobre las unidades monetarias completas y los centavos sobrantes para conservar la precisión con importes grandes. Al mostrar el resultado, los centavos vuelven a aparecer como dos decimales.

Por ejemplo, con 25 unidades a $ 1.000,00 cada una, el subtotal es $ 25.000,00. El descuento del 20 % equivale a $ 5.000,00 y el cliente paga $ 20.000,00.

## 3. Código fuente

- [ejercicio-1.html](html/ejercicio-1.html) contiene el formulario, el resumen y la tabla de descuentos.
- [ejercicio-1.js](javascript/ejercicio-1.js) contiene las condiciones, los cálculos y la conexión con los campos y el resumen. Sus comentarios explican cada bloque.

La página del ejercicio carga su archivo JavaScript con `defer`. Una vez leído el HTML, el navegador define las funciones de cálculo y luego conecta el formulario. El cálculo se realiza al pulsar **Calcular pago**.

## 4. Pruebas y pantallas de ejecución

Se usó un precio unitario de $ 1.000,00 para comprobar ambos lados de cada cambio de tramo.

| Unidades | Subtotal | Porcentaje | Descuento | Total a pagar |
| ---: | ---: | ---: | ---: | ---: |
| 9 | $ 9.000,00 | 0 % | $ 0,00 | $ 9.000,00 |
| 10 | $ 10.000,00 | 10 % | $ 1.000,00 | $ 9.000,00 |
| 24 | $ 24.000,00 | 10 % | $ 2.400,00 | $ 21.600,00 |
| 25 | $ 25.000,00 | 20 % | $ 5.000,00 | $ 20.000,00 |
| 100 | $ 100.000,00 | 20 % | $ 20.000,00 | $ 80.000,00 |
| 101 | $ 101.000,00 | 40 % | $ 40.400,00 | $ 60.600,00 |

### Menú inicial

![Menú con los tres ejercicios disponibles](capturas/00-menu.png)

### Formulario del ejercicio 1

![Formulario inicial con los campos de unidades y precio](capturas/ejercicio-1/01-formulario.png)

### 9 unidades con 0 % de descuento

![Resumen de 9 unidades con total de 9.000 pesos](capturas/ejercicio-1/02-sin-descuento.png)

### 10 unidades con 10 % de descuento

![Resumen de 10 unidades con total de 9.000 pesos](capturas/ejercicio-1/03-descuento-10.png)

### 25 unidades con 20 % de descuento

![Resumen de 25 unidades con total de 20.000 pesos](capturas/ejercicio-1/04-descuento-20.png)

### 101 unidades con 40 % de descuento

![Resumen de 101 unidades con total de 60.600 pesos](capturas/ejercicio-1/05-descuento-40.png)
