const url = "https://api.github.com/users";
const consultar = document.querySelector("#consultar");
const estado = document.querySelector("#estado");
const cantidad = document.querySelector("#cantidad");

async function consultarCantidad() {
  consultar.disabled = true;
  cantidad.hidden = true;
  cantidad.textContent = "";
  estado.textContent = "Consultando GitHub…";
  estado.hidden = false;

  try {
    const respuesta = await fetch(url);
    if (!respuesta.ok) {
      estado.textContent = "GitHub respondió con HTTP " + respuesta.status + ".";
      return;
    }

    const registros = await respuesta.json();
    if (!Array.isArray(registros)) {
      estado.textContent = "GitHub no devolvió un arreglo de registros.";
      return;
    }

    cantidad.textContent = registros.length;
    cantidad.hidden = false;
    estado.hidden = true;
  } catch (error) {
    estado.textContent = error instanceof SyntaxError
      ? "La respuesta de GitHub no contiene JSON válido."
      : "No se pudo completar la consulta a GitHub. Inténtalo de nuevo.";
  } finally {
    consultar.disabled = false;
  }
}

consultar.addEventListener("click", consultarCantidad);