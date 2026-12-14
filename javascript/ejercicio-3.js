"use strict";

// Recibe tres enteros positivos validados por el formulario.
function obtenerMayor(primero, segundo, tercero) {
  // El primer número sirve como valor inicial para comparar.
  let mayor = primero;

  if (segundo > mayor) {
    mayor = segundo;
  }

  // El tercero se compara con el mayor de los dos primeros.
  if (tercero > mayor) {
    mayor = tercero;
  }

  return mayor;
}

// Obtiene los campos y el párrafo donde se muestra el resultado.
const formulario = document.querySelector("#comparacion");
const campoPrimero = document.querySelector("#primero");
const campoSegundo = document.querySelector("#segundo");
const campoTercero = document.querySelector("#tercero");
const resultado = document.querySelector("#resultado");

// Al editar cualquier campo, limpia el resultado de la comparación anterior.
formulario.addEventListener("input", () => {
  resultado.textContent = "—";
});

// El navegador valida los campos antes de enviar el formulario.
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // Mantiene al usuario en la misma página.
  const primero = campoPrimero.valueAsNumber;
  const segundo = campoSegundo.valueAsNumber;
  const tercero = campoTercero.valueAsNumber;
  const mayor = obtenerMayor(primero, segundo, tercero);

  resultado.textContent = `El número mayor es ${mayor}.`;
});
