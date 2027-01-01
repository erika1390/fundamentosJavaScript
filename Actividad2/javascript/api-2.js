const url = "https://api.github.com/users/1";
const consultar = document.querySelector("#consultar");
const estado = document.querySelector("#estado");
const salida = document.querySelector("#claves");

consultar.addEventListener("click", async () => {
  consultar.disabled = true;
  salida.hidden = true;
  salida.textContent = "";
  estado.textContent = "Consultando GitHub…";

  try {
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      estado.textContent = "GitHub respondió con HTTP " + respuesta.status + ".";
      return;
    }

    const registro = await respuesta.json();
    if (registro === null || typeof registro !== "object" || Array.isArray(registro)) {
      estado.textContent = "GitHub no devolvió un objeto JSON.";
      return;
    }

    const claves = Object.keys(registro);
    salida.textContent = claves.join("\n");
    salida.hidden = claves.length === 0;
    estado.textContent = claves.length === 0
      ? "El registro no contiene claves."
      : "HTTP " + respuesta.status + ". Claves recibidas: " + claves.length + ".";
  } catch (error) {
    estado.textContent = error instanceof SyntaxError
      ? "La respuesta de GitHub no contiene JSON válido."
      : "No se pudo completar la consulta a GitHub. Inténtalo de nuevo.";
  } finally {
    consultar.disabled = false;
  }
});