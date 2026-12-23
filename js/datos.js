// Guarda las ideas en este navegador.
// Todas las funciones devuelven una promesa: para usar una base de datos
// en internet basta con cambiar este archivo, sin tocar app.js.
const Datos = (() => {
  const CLAVE = "mural-ideas";

  function leer() {
    try {
      const lista = JSON.parse(localStorage.getItem(CLAVE));
      return Array.isArray(lista) ? lista : [];
    } catch (error) {
      return [];
    }
  }

  function escribir(lista) {
    localStorage.setItem(CLAVE, JSON.stringify(lista));
  }

  async function listar() {
    return leer();
  }

  async function agregar(texto, grupo) {
    const idea = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      texto,
      grupo,
      hecha: false,
      creada: new Date().toISOString()
    };
    escribir([idea, ...leer()]);
    return idea;
  }

  async function marcar(id, hecha) {
    escribir(leer().map((idea) => (idea.id === id ? { ...idea, hecha } : idea)));
  }

  async function borrar(id) {
    escribir(leer().filter((idea) => idea.id !== id));
  }

  return { listar, agregar, marcar, borrar };
})();
