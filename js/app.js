const GRUPOS = { proyecto: "Proyecto", estudio: "Estudio", casa: "Casa" };

const formulario = document.getElementById("nueva");
const texto = document.getElementById("texto");
const grupo = document.getElementById("grupo");
const aviso = document.getElementById("aviso");
const lista = document.getElementById("lista");
const vacio = document.getElementById("vacio");
const cuenta = document.getElementById("cuenta");
const filtros = document.getElementById("filtros");
const tema = document.getElementById("tema");

let filtro = "todas";

function crearBoton(nombre, accion) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.textContent = nombre;
  boton.addEventListener("click", () => intentar(accion));
  return boton;
}

function crearIdea(idea) {
  const fila = document.createElement("li");
  fila.className = idea.hecha ? "idea hecha" : "idea";

  const contenido = document.createElement("p");
  contenido.className = "idea-texto";
  contenido.textContent = idea.texto;

  const pie = document.createElement("div");
  pie.className = "idea-pie";

  const etiqueta = document.createElement("span");
  etiqueta.className = "grupo";
  etiqueta.dataset.grupo = idea.grupo;
  etiqueta.textContent = GRUPOS[idea.grupo] || "Sin tema";

  pie.append(
    etiqueta,
    crearBoton(idea.hecha ? "Desmarcar" : "Marcar hecha", () => Datos.marcar(idea.id, !idea.hecha)),
    crearBoton("Borrar", () => Datos.borrar(idea.id))
  );
  fila.append(contenido, pie);
  return fila;
}

async function dibujar() {
  const ideas = await Datos.listar();
  const visibles = ideas.filter((idea) => {
    if (filtro === "hechas") return idea.hecha;
    if (filtro === "pendientes") return !idea.hecha;
    return true;
  });
  lista.replaceChildren(...visibles.map(crearIdea));
  vacio.hidden = visibles.length > 0;
  cuenta.textContent = ideas.length === 1 ? "1 idea" : ideas.length + " ideas";
}

async function intentar(accion) {
  try {
    await accion();
    aviso.textContent = "";
    await dibujar();
    return true;
  } catch (error) {
    aviso.textContent = "No se pudo guardar. Revisa que el navegador permita guardar datos.";
    return false;
  }
}

function ponerTema(oscuro) {
  document.documentElement.dataset.tema = oscuro ? "oscuro" : "claro";
  tema.setAttribute("aria-pressed", String(oscuro));
}

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const idea = texto.value.trim();
  if (!idea) return;
  if (await intentar(() => Datos.agregar(idea, grupo.value))) {
    texto.value = "";
    texto.focus();
  }
});

filtros.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button");
  if (!boton) return;
  filtro = boton.dataset.filtro;
  for (const otro of filtros.children) {
    otro.setAttribute("aria-pressed", String(otro === boton));
  }
  dibujar();
});

tema.addEventListener("click", () => {
  ponerTema(document.documentElement.dataset.tema !== "oscuro");
});

ponerTema(matchMedia("(prefers-color-scheme: dark)").matches);
dibujar();
