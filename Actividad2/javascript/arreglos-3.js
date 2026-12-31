function leerArreglo(texto) {
  const partes = texto.split(",").map((parte) => parte.trim());
  const numeros = partes.map(Number);

  if (partes.some((parte) => !/^[+-]?\d+$/.test(parte)) ||
      numeros.some((numero) => !Number.isSafeInteger(numero))) {
    return null;
  }

  return numeros;
}

function combinarYOrdenar(primero, segundo) {
  const combinado = primero.concat(segundo);

  for (let indice = 1; indice < combinado.length; indice++) {
    const numero = combinado[indice];
    let posicion = indice - 1;

    while (posicion >= 0 && combinado[posicion] > numero) {
      combinado[posicion + 1] = combinado[posicion];
      posicion--;
    }

    combinado[posicion + 1] = numero;
  }

  return combinado;
}

const formulario = document.querySelector("#formulario");
const campos = [
  { entrada: document.querySelector("#primer-arreglo"), error: document.querySelector("#error-primero") },
  { entrada: document.querySelector("#segundo-arreglo"), error: document.querySelector("#error-segundo") }
];
const estado = document.querySelector("#estado");
const resultado = document.querySelector("#resultado");

for (const { entrada, error } of campos) {
  entrada.addEventListener("input", () => {
    entrada.removeAttribute("aria-invalid");
    error.hidden = true;
    resultado.hidden = true;
    estado.hidden = false;
  });
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const arreglos = campos.map(({ entrada }) => leerArreglo(entrada.value));
  campos.forEach(({ entrada, error }, indice) => {
    const invalido = arreglos[indice] === null;
    if (invalido) {
      entrada.setAttribute("aria-invalid", "true");
      error.textContent = "Ingresa uno o más enteros válidos separados por comas.";
    }
    error.hidden = !invalido;
  });

  const primerInvalido = arreglos.indexOf(null);
  if (primerInvalido !== -1) {
    campos[primerInvalido].entrada.focus();
    return;
  }

  const [primero, segundo] = arreglos;
  const combinado = combinarYOrdenar(primero, segundo);
  resultado.textContent = "[" + combinado.join(", ") + "]";
  estado.hidden = true;
  resultado.hidden = false;
});