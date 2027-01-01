const url = "https://api.github.com/users/1";
const consultar = document.querySelector("#consultar");
const estado = document.querySelector("#estado");
const salida = document.querySelector("#valores");

consultar.addEventListener("click", () => {
  consultar.disabled = true;
  salida.hidden = true;
  salida.textContent = "";
  estado.textContent = "Consultando GitHub…";

  fetch(url)
    .catch(() => {
      throw new Error("No se pudo conectar con GitHub. Inténtalo de nuevo.");
    })
    .then((respuesta) => {
      if (!respuesta.ok) {
        throw new Error("GitHub respondió con HTTP " + respuesta.status + ".");
      }

      return respuesta.json().catch(() => {
        throw new Error("No se pudo leer el cuerpo de la respuesta como JSON.");
      });
    })
    .then((registro) => {
      if (registro === null || typeof registro !== "object" || Array.isArray(registro)) {
        throw new Error("GitHub no devolvió un objeto JSON.");
      }

      const valores = Object.values(registro);
      salida.textContent = JSON.stringify(valores, null, 2);
      salida.hidden = false;
      estado.textContent = "Valores recibidos: " + valores.length + ".";
    })
    .catch((error) => {
      estado.textContent = error.message;
    })
    .finally(() => {
      consultar.disabled = false;
    });
});