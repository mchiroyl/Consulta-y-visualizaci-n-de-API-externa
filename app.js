// app.js — Consumo de Rick & Morty API (sin frameworks)
const API = "https://rickandmortyapi.com/api/character";

const grid = document.getElementById("grid");
const errorBox = document.getElementById("error");
const spinner = document.getElementById("spinner");
const statusText = document.getElementById("statusText");
const pageInfo = document.getElementById("pageInfo");
const btnPrev = document.getElementById("prev");
const btnNext = document.getElementById("next");
const form = document.getElementById("searchForm");
const qInput = document.getElementById("q");
const statusSelect = document.getElementById("status");
const btnClear = document.getElementById("btnClear");

let curPage = 1;
let lastQuery = { name: "", status: "" };
let aborter = null;

function setLoading(on) {
  spinner.style.visibility = on ? "visible" : "hidden";
}

function setStatus(msg) {
  statusText.textContent = msg;
}

function showError(msg) {
  errorBox.hidden = false;
  errorBox.textContent = msg;
}

function clearError() {
  errorBox.hidden = true;
  errorBox.textContent = "";
}

function buildURL(page = 1, { name, status } = {}) {
  const url = new URL(API);
  url.searchParams.set("page", page);
  if (name) url.searchParams.set("name", name);
  if (status) url.searchParams.set("status", status);
  return url.toString();
}

function characterCard(c) {
  return `
  <article class="card">
    <figure>
      <img loading="lazy" src="${c.image}" alt="Retrato de ${c.name}" />
      <span class="tag">${c.status} • ${c.species}</span>
    </figure>
    <div class="content">
      <h3>${c.name}</h3>
      <div class="meta">
        <span>⟶ Origen: ${c.origin?.name || "?"}</span>
        <span>🌎 Ubicación: ${c.location?.name || "?"}</span>
        <span>🎬 Apariciones: ${c.episode?.length ?? 0}</span>
      </div>
    </div>
  </article>`;
}

async function fetchCharacters(page = 1, query = {}) {
  // Cancelar solicitud anterior si existe
  if (aborter) aborter.abort();
  aborter = new AbortController();

  const url = buildURL(page, query);
  setLoading(true);
  clearError();
  setStatus("Cargando...");
  grid.innerHTML = "";

  try {
    const res = await fetch(url, { signal: aborter.signal });
    if (!res.ok) {
      // Respuestas 404 de la API significan "sin resultados" para esa búsqueda/página
      if (res.status === 404) {
        btnPrev.disabled = true;
        btnNext.disabled = true;
        pageInfo.textContent = "Sin resultados";
        setStatus("No se encontraron personajes con ese filtro.");
        grid.innerHTML = "";
        return;
      }
      throw new Error(`Error HTTP ${res.status}`);
    }
    const data = await res.json();

    // Pintar cards
    if (Array.isArray(data.results)) {
      grid.innerHTML = data.results.map(characterCard).join("");
    } else {
      grid.innerHTML = "";
    }

    // Paginación
    btnPrev.disabled = !data.info?.prev;
    btnNext.disabled = !data.info?.next;
    curPage = page;
    const total = data.info?.count ?? 0;
    pageInfo.textContent = `Página ${curPage} — ${total} resultados`;
    setStatus("Listo.");
  } catch (err) {
    if (err.name === "AbortError") return;
    console.error(err);
    showError("Ocurrió un error al consultar la API. Ver consola para más detalles.");
    setStatus("Error.");
  } finally {
    setLoading(false);
  }
}

// Eventos UI
btnPrev.addEventListener("click", () => fetchCharacters(curPage - 1, lastQuery));
btnNext.addEventListener("click", () => fetchCharacters(curPage + 1, lastQuery));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  lastQuery = {
    name: qInput.value.trim(),
    status: statusSelect.value.trim()
  };
  fetchCharacters(1, lastQuery);
});

btnClear.addEventListener("click", () => {
  qInput.value = "";
  statusSelect.value = "";
  lastQuery = { name: "", status: "" };
  fetchCharacters(1, lastQuery);
});

// Primera carga
fetchCharacters(1, lastQuery);
