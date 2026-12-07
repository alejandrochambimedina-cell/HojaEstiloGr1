# FrameworkLab · Materialize (Semana 17)

Catálogo de talleres migrado a Materialize 2.4.0 (CSS Avanzado 2 · UTP).

## Uso
```bash
npm install     # genera package-lock.json y descarga Materialize + Vite
npm run dev     # copia vendor/ y abre el servidor local
npm test        # 4 pruebas con node:test
npm run build   # genera dist/
npm run preview
```
Tras clonar el repositorio usa `npm ci` para reproducir el árbol bloqueado.
`public/vendor/` se genera con `npm run prepare:vendor` (lo ejecutan dev y build).
