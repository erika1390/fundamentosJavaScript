function calcularModa(numeros) {
  const frecuencias = new Map();

  for (const numero of numeros) {
    frecuencias.set(numero, (frecuencias.get(numero) ?? 0) + 1);
  }

  let frecuenciaMaxima = 1;
  let modas = [];

  for (const [numero, frecuencia] of frecuencias) {
    if (frecuencia > frecuenciaMaxima) {
      frecuenciaMaxima = frecuencia;
      modas = [numero];
    } else if (frecuencia === frecuenciaMaxima && frecuencia > 1) {
      modas.push(numero);
    }
  }

  return { modas, frecuenciaMaxima };
}

const formulario = document.querySelector("#formulario");
const entrada = document.querySelector("#arreglo");
const error = document.querySelector("#error-arreglo");
const estado = document.querySelector("#estado");
const resultado = document.querySelector("#moda");

entrada.addEventListener("input", () => {
  entrada.removeAttribute("aria-invalid");
  error.hidden = true;
  resultado.hidden = true;
  estado.textContent = "Ingresa el arreglo para calcular la moda.";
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

  const { modas, frecuenciaMaxima } = calcularModa(numeros);
  if (modas.length === 0) {
    estado.textContent = "No hay moda: ningún valor se repite.";
    return;
  }

  const etiqueta = modas.length === 1 ? "Moda" : "Modas";
  resultado.textContent = etiqueta + ": " + modas.join(", ");
  estado.textContent = "Frecuencia de cada moda: " + frecuenciaMaxima + " veces.";
  resultado.hidden = false;
});