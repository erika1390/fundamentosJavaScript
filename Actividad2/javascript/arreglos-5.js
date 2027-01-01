function leerArreglo(texto) {
  const partes = texto.split(",").map((parte) => parte.trim());
  const numeros = partes.map(Number);

  if (partes.some((parte) => !/^[+-]?\d+$/.test(parte)) ||
      numeros.some((numero) => !Number.isSafeInteger(numero))) {
    return null;
  }

  return numeros;
}

function ordenarMinimos(primero, segundo) {
  const minimos = [];

  for (let indice = 0; indice < primero.length; indice++) {
    const menor = Math.min(primero[indice], segundo[indice]);
    minimos.push(menor);
  }

  for (let indice = 1; indice < minimos.length; indice++) {
    const menor = minimos[indice];
    let posicion = indice - 1;

    while (posicion >= 0 && minimos[posicion] < menor) {
      minimos[posicion + 1] = minimos[posicion];
      posicion--;
    }

    minimos[posicion + 1] = menor;
  }

  return minimos;
}

const formulario = document.querySelector("#formulario");
const campos = [
  { entrada: document.querySelector("#primer-arreglo"), error: document.querySelector("#error-primero") },
  { entrada: document.querySelector("#segundo-arreglo"), error: document.querySelector("#error-segundo") }
];
const estado = document.querySelector("#estado");
const resultado = document.querySelector("#resultado");

for (const { entrada } of campos) {
  entrada.addEventListener("input", () => {
    for (const campo of campos) {
      campo.entrada.removeAttribute("aria-invalid");
      campo.error.hidden = true;
    }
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
  if (primero.length !== segundo.length) {
    const { entrada, error } = campos[1];
    entrada.setAttribute("aria-invalid", "true");
    error.textContent = "Ambos arreglos deben tener el mismo tamaño.";
    error.hidden = false;
    entrada.focus();
    return;
  }

  const minimos = ordenarMinimos(primero, segundo);
  resultado.textContent = "[" + minimos.join(", ") + "]";
  estado.hidden = true;
  resultado.hidden = false;
});