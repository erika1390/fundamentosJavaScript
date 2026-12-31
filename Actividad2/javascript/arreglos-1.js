function calcularEstadisticas(valores) {
  let mayor = valores[0];
  let menor = valores[0];
  let suma = 0n;

  for (const numero of valores) {
    if (numero > mayor) {
      mayor = numero;
    }
    if (numero < menor) {
      menor = numero;
    }
    suma += BigInt(numero);
  }

  const cantidad = BigInt(valores.length);
  const promedio = Number(suma / cantidad) + Number(suma % cantidad) / valores.length;
  return { mayor, menor, promedio };
}

const formulario = document.querySelector("#formulario");
const entrada = document.querySelector("#arreglo");
const error = document.querySelector("#error-arreglo");
const estado = document.querySelector("#estado");
const estadisticas = document.querySelector("#estadisticas");

entrada.addEventListener("input", () => {
  entrada.removeAttribute("aria-invalid");
  error.hidden = true;
  estadisticas.hidden = true;
  estado.hidden = false;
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

  const { mayor, menor, promedio } = calcularEstadisticas(numeros);
  document.querySelector("#mayor").textContent = mayor;
  document.querySelector("#menor").textContent = menor;
  document.querySelector("#promedio").textContent = promedio.toLocaleString("es-CO", {
    maximumFractionDigits: 2
  });
  estado.hidden = true;
  estadisticas.hidden = false;
});