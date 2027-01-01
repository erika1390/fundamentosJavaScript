const formulario = document.querySelector("#busqueda");
const entrada = document.querySelector("#login");

const buscar = document.querySelector("#consultar");
const estado = document.querySelector("#estado");
const salida = document.querySelector("#valores");

async function consultarUsuario(url) {
  const respuesta = await fetch(url);
  if (respuesta.status === 404) {
    return null;
  }
  if (!respuesta.ok) {
    throw new Error("GitHub respondió con HTTP " + respuesta.status + ".");
  }

  const registro = await respuesta.json();
  if (registro === null || typeof registro !== "object" ||
      Array.isArray(registro) || typeof registro.login !== "string") {
    throw new Error("GitHub no devolvió un registro de usuario válido.");
  }
  return registro;
}

entrada.addEventListener("input", () => {
  entrada.removeAttribute("aria-invalid");
  salida.hidden = true;
  estado.textContent = "Escribe un login para consultar GitHub.";
});

async function buscarUsuario(evento) {
  evento.preventDefault();
  if (buscar.disabled) return;

  const login = entrada.value.trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(login) || login.length > 39) {
    entrada.setAttribute("aria-invalid", "true");
    estado.textContent = "Ingresa un login válido de GitHub (letras, números o guiones entre caracteres).";
    entrada.focus();
    return;
  }

  const url = "https://api.github.com/users/" + encodeURIComponent(login);
  entrada.readOnly = true;
  buscar.disabled = true;
  salida.hidden = true;
  salida.textContent = "";
  estado.textContent = "Buscando el usuario en GitHub…";

  try {
    const registro = await consultarUsuario(url);

    if (registro === null) {
      estado.textContent = "No se encontró un usuario público con el login " + login + ".";
      return;
    }

    if (registro.login.toLowerCase() !== login) {
      estado.textContent = "El registro recibido no corresponde al login " + login + ".";
      return;
    }

    salida.textContent = JSON.stringify(Object.values(registro), null, 2);
    salida.hidden = false;
    estado.textContent = "Usuario encontrado.";
  } catch (error) {
    estado.textContent = error instanceof SyntaxError
      ? "La respuesta de GitHub no contiene JSON válido."
      : error instanceof TypeError
        ? "No se pudo completar la consulta a GitHub. Inténtalo de nuevo."
        : error.message;
  } finally {
    buscar.disabled = false;
    entrada.readOnly = false;
  }
}

formulario.addEventListener("submit", buscarUsuario);