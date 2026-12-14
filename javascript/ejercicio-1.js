"use strict";

// Evalúa los límites de mayor a menor. El primer tramo que coincide fija la tasa.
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

// Calcula el desglose a partir de la cantidad y el precio que acepta el formulario.
function calcularCompra(unidades, precioUnitario) {
  // Trabaja con centavos enteros para mantener la precisión de los importes.
  const precioEnCentavos = Math.round(precioUnitario * 100);
  const subtotal = unidades * precioEnCentavos;

  // Identifica qué dato excede el rango que se puede calcular con precisión.
  if (!Number.isSafeInteger(unidades)) {
    return { mensajeError: "La cantidad de unidades es demasiado grande. Ingresa una cantidad menor." };
  }
  if (precioEnCentavos > Number.MAX_SAFE_INTEGER / 100) {
    return { mensajeError: "El precio unitario es demasiado alto. Ingresa un precio menor." };
  }
  if (!Number.isSafeInteger(subtotal)) {
    return { mensajeError: "El subtotal es demasiado alto. Reduce la cantidad de unidades o el precio unitario." };
  }

  const porcentaje = obtenerPorcentaje(unidades);
  // Aplica la tasa a los pesos completos y redondea los centavos sobrantes.
  // Así se evita multiplicar el subtotal completo por el porcentaje.
  const centavosRestantes = subtotal % 100;
  const descuento = ((subtotal - centavosRestantes) / 100) * porcentaje
    + Math.round(centavosRestantes * porcentaje / 100);
  const total = subtotal - descuento;

  return { porcentaje, subtotal, descuento, total };
}

// Busca en el HTML los campos de entrada y los elementos donde salen los resultados.
const formulario = document.querySelector("#compra");
const campoUnidades = document.querySelector("#unidades");
const campoPrecio = document.querySelector("#precio");
const error = document.querySelector("#error");
const subtotalMostrado = document.querySelector("#subtotal");
const descuentoMostrado = document.querySelector("#descuento");
const etiquetaDescuento = document.querySelector("#etiqueta-descuento");
const totalMostrado = document.querySelector("#total");

// Usa la puntuación de Colombia y muestra siempre dos decimales.
const formatoImporte = new Intl.NumberFormat("es-CO", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function mostrarImporte(centavos) {
  // Obtiene los separadores del formato local y coloca los centavos como dos dígitos.
  const centavosRestantes = centavos % 100;
  const parteEntera = (centavos - centavosRestantes) / 100;
  return "$ " + formatoImporte.formatToParts(parteEntera)
    .map((parte) => parte.type === "fraction"
      ? String(centavosRestantes).padStart(2, "0")
      : parte.value)
    .join("");
}

// Al editar un campo, borra el resumen y el mensaje del cálculo anterior.
formulario.addEventListener("input", () => {
  error.hidden = true;
  subtotalMostrado.textContent = "—";
  descuentoMostrado.textContent = "—";
  etiquetaDescuento.textContent = "Descuento";
  totalMostrado.textContent = "—";
});

// El HTML valida los campos antes de que se ejecute esta función.
formulario.addEventListener("submit", (evento) => {
  // Mantiene el formulario en pantalla al pulsar «Calcular pago».
  evento.preventDefault();

  // Lee ambos campos como números y obtiene el desglose.
  const unidades = campoUnidades.valueAsNumber;
  const precioUnitario = campoPrecio.valueAsNumber;
  const compra = calcularCompra(unidades, precioUnitario);

  // Muestra el motivo devuelto por el cálculo y detiene la actualización del resumen.
  if (compra.mensajeError) {
    error.textContent = compra.mensajeError;
    error.hidden = false;
    return;
  }

  // Escribe el porcentaje y los tres importes en el resumen.
  const { porcentaje, subtotal, descuento, total } = compra;

  etiquetaDescuento.textContent = `Descuento (${porcentaje} %)`;
  subtotalMostrado.textContent = mostrarImporte(subtotal);
  descuentoMostrado.textContent = mostrarImporte(descuento);
  totalMostrado.textContent = mostrarImporte(total);
});
