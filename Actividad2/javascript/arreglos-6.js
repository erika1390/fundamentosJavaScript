function extraerDiagonal(matriz) {
  const diagonal = [];

  for (let indice = 0; indice < matriz.length; indice++) {
    diagonal.push(matriz[indice][indice]);
  }

  return diagonal;
}

const formularioTamano = document.querySelector("#tamano-form");
const entradaTamano = document.querySelector("#tamano");
const errorTamano = document.querySelector("#error-tamano");
const formulario = document.querySelector("#formulario");
const dimension = document.querySelector("#dimension");
const cuadricula = document.querySelector("#matriz");
const errorMatriz = document.querySelector("#error-matriz");
const estado = document.querySelector("#estado");
const resultado = document.querySelector("#resultado");
let celdas = [];

entradaTamano.addEventListener("input", () => {
  entradaTamano.removeAttribute("aria-invalid");
  errorTamano.hidden = true;
  formulario.hidden = true;
  resultado.hidden = true;
  estado.textContent = "Genera la matriz para ingresar sus valores.";
});

formularioTamano.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const tamano = entradaTamano.valueAsNumber;
  if (!Number.isInteger(tamano) || tamano < 1 || tamano > 25 || tamano % 2 === 0) {
    entradaTamano.setAttribute("aria-invalid", "true");
    errorTamano.textContent = "Elige un número impar de 1 a 25.";
    errorTamano.hidden = false;
    entradaTamano.focus();
    return;
  }

  if (!formulario.hidden) {
    celdas[0][0].focus();
    return;
  }

  cuadricula.replaceChildren();
  cuadricula.style.setProperty("--columnas", tamano);
  dimension.textContent = "Valores de la matriz de " + tamano + " × " + tamano;
  celdas = [];

  for (let fila = 0; fila < tamano; fila++) {
    const filaCeldas = [];
    for (let columna = 0; columna < tamano; columna++) {
      const celda = document.createElement("input");
      celda.type = "text";
      celda.required = true;
      celda.setAttribute("aria-label", "Fila " + (fila + 1) + ", columna " + (columna + 1));
      celda.setAttribute("aria-describedby", "error-matriz");
      cuadricula.append(celda);
      filaCeldas.push(celda);
    }
    celdas.push(filaCeldas);
  }

  errorMatriz.hidden = true;
  formulario.hidden = false;
  estado.textContent = "Completa todas las celdas para extraer la diagonal.";
  celdas[0][0].focus();
});

cuadricula.addEventListener("input", (evento) => {
  evento.target.removeAttribute("aria-invalid");
  errorMatriz.hidden = true;
  resultado.hidden = true;
  estado.textContent = "Pulsa «Extraer diagonal» para ver el resultado.";
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (formulario.hidden) return;

  const matriz = [];
  for (const [fila, filaCeldas] of celdas.entries()) {
    const valores = [];
    for (const [columna, celda] of filaCeldas.entries()) {
      const texto = celda.value.trim();
      const numero = Number(texto);
      if (!/^[+-]?\d+$/.test(texto) || !Number.isSafeInteger(numero)) {
        celda.setAttribute("aria-invalid", "true");
        errorMatriz.textContent = "Fila " + (fila + 1) + ", columna " + (columna + 1) + ": ingresa un entero válido.";
        errorMatriz.hidden = false;
        celda.focus();
        return;
      }
      valores.push(numero);
    }
    matriz.push(valores);
  }

  const diagonal = extraerDiagonal(matriz);
  estado.textContent = "Matriz de " + matriz.length + " × " + matriz.length + ".";
  resultado.textContent = "[" + diagonal.join(", ") + "]";
  resultado.hidden = false;
});