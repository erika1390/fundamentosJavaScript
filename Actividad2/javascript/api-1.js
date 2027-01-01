const url = "https://api.github.com/users/1";
const consultar = document.querySelector("#consultar");
const estado = document.querySelector("#estado");
const registro = document.querySelector("#registro");

consultar.addEventListener("click", () => {
  const xhr = new XMLHttpRequest();

  xhr.open("GET", url, true);
  xhr.responseType = "json";
  xhr.timeout = 15000;

  xhr.addEventListener("load", () => {
    if (xhr.status !== 200) {
      estado.textContent = "GitHub respondió con HTTP " + xhr.status + ".";
      return;
    }

    if (xhr.response === null) {
      estado.textContent = "GitHub respondió con HTTP 200, pero no devolvió un registro JSON válido.";
      return;
    }

    registro.textContent = JSON.stringify(xhr.response, null, 2);
    registro.hidden = false;
    estado.textContent = "HTTP 200. Registro recibido.";
  });

  xhr.addEventListener("error", () => {
    estado.textContent = "No se pudo conectar con GitHub. Comprueba tu conexión e inténtalo de nuevo.";
  });

  xhr.addEventListener("timeout", () => {
    estado.textContent = "GitHub no respondió en 15 segundos. Inténtalo de nuevo.";
  });

  xhr.addEventListener("loadend", () => {
    consultar.disabled = false;
  });

  consultar.disabled = true;
  registro.hidden = true;
  registro.textContent = "";
  estado.textContent = "Consultando GitHub…";
  xhr.send();
});