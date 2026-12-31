function obtenerValoresUnicos(numeros) {
  const frecuencias = new Map();

  for (const numero of numeros) {
    if (frecuencias.has(numero)) {
      frecuencias.set(numero, frecuencias.get(numero) + 1);
    } else {
      frecuencias.set(numero, 1);
    }
  }

  const unicos = [];
  for (const [numero, frecuencia] of frecuencias) {
    if (frecuencia === 1) {
      unicos.push(numero);
    }
  }

  return unicos;
}

const formulario = document.querySelector("#formulario");
const entrada = document.querySelector("#arreglo");
const error = document.querySelector("#error-arreglo");
const estado = document.querySelector("#estado");
const listado = document.querySelector("#valores-unicos");

entrada.addEventListener("input", () => {
  entrada.removeAttribute("aria-invalid");
  error.hidden = true;
  listado.hidden = true;
  listado.replaceChildren();
  estado.textContent = "Ingresa el arreglo para ver los valores únicos.";
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const partes = entrada.value.split(",").map((parte) => parte.trim());
  const numeros = partes.map(Number);
  if (partes.some((parte) => !/^[+-]?\d+$/.test(parte)) ||
      numeros.some((numero) => !Number.isSafeInteger(numero))) {
    entrada.setAttribute("aria-invalid", "true");
    error.textContent = "Ingresa uno o más enteros válidos separados por comas.";
    error.hidden = false;
    entrada.focus();
    return;
  }

  const unicos = obtenerValoresUnicos(numeros);
  const elementos = unicos.map((numero) => {
    const elemento = document.createElement("li");
    elemento.textContent = numero;
    return elemento;
  });

  listado.replaceChildren(...elementos);
  listado.hidden = unicos.length === 0;
  estado.textContent = unicos.length === 0
    ? "Ningún valor aparece una sola vez."
    : "Listado en el orden original del arreglo.";
});