# Consulta y visualización de API externa — Frontend (Rick & Morty)

Este mini-proyecto consume la **Rick and Morty API** desde el **frontend** (HTML + CSS + JS) y muestra personajes en **tarjetas** con búsqueda, filtro por estado y **paginación**.

## ¿Por qué esta API?
- **Sin clave** y con **CORS habilitado**.
- Datos **visuales** (imágenes) → resultado atractivo.
- Documentación clara: <https://rickandmortyapi.com/documentation/>

## Requisitos a cubrir
- ✅ Petición **GET** desde el frontend (`fetch`).
- ✅ Visualización en **cards** + **paginación**.
- ✅ **Estilos** mínimos en `styles.css`.
- ✅ **Manejo de errores** (`try/catch`, `AbortController`, mensajes en UI).

## Cómo ejecutar
1. Clona o descarga este repositorio.
2. Abre `index.html` con **Live Server** (VS Code)
3. Usa la **búsqueda** (por nombre), el **filtro de estado** (Alive/Dead/Unknown) y la **paginación**.

## Estructura
```
/
├─ index.html
├─ styles.css
└─ app.js
```

## Notas
- Este proyecto no requiere backend ni claves de API.