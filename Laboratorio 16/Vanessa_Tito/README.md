# FrameworkLab · Material Design 3 (Semana 16)

Curso: Hojas de Estilo en Cascada Avanzado · Unidad IV
Autora: Vanessa Tito

Catálogo de talleres con Material Web, HTML semántico y CSS Grid adaptable.
Conserva los tres talleres de la semana 15 y añade el cuarto del reto.

## Instalación y ejecución
```bash
cd Vanessa_Tito
npm install        # genera package-lock.json y node_modules/
npm run dev        # abre la URL local que muestra Vite
npm run build      # genera dist/
```
Requiere Node.js y npm. Entregar sin `node_modules/` (incluir `package-lock.json` tras `npm install`).

## Estructura
```
Vanessa_Tito/
├── index.html
├── package.json
├── package-lock.json   (se genera con npm install)
├── src/
│   ├── estilos.css
│   └── main.js
├── README.md
├── PRUEBAS.md          (matriz T01–T12)
└── COMPARATIVA.md      (matriz y decisión técnica)
```

## Funciones
Búsqueda (sin distinguir tildes), diálogo de detalles, inscripción en memoria
(un clic por taller) y tema claro/oscuro con tokens `--md-sys-color-*`.

## Restricciones
- Las inscripciones viven en un `Set` en memoria: se pierden al recargar. La persistencia está fuera del alcance de la semana.
- `@material/web` está en modo de mantenimiento (según su repositorio oficial); se usa con fines de estudio.

## Decisiones de diseño
- Los colores se expresan como roles semánticos; el tema oscuro solo sustituye roles.
- Layout (Grid de 1/2/3 columnas) y foco visible son CSS propio: M3 no los resuelve solo.
- `prefers-reduced-motion` limita el desplazamiento hover.

## Reto: cuarto taller «Variables CSS y temas»
- Participa en búsqueda, diálogo e inscripción igual que los demás (mismo marcado y mismo JS, sin cambios en los tres originales).
- Tokens documentados:
  1. `--md-sys-color-primary` (semántico): color de acción y énfasis; lo usan botón principal, enlaces y foco. Cambia al alternar el tema.
  2. `--md-sys-color-surface-container` (semántico): fondo de tarjetas, estado y notas, con una sola definición por tema.
  3. `--md-filled-button-container-shape` (de componente): redondeo de .75rem en los botones, elegido para diferenciarlos de la forma pill por defecto y armonizar con las tarjetas, sin tocar cada botón.
- Contraste claro/oscuro: capturar la pantalla en ambos temas (pendiente de adjuntar).
- Reflexión sobre deuda técnica: los tokens reducen el costo de cambiar la paleta, pero dependo de `@material/web`, que está en mantenimiento; los nombres de tokens de componente podrían cambiar y habría que revisarlos. Por eso aislé los ajustes en una sección del CSS (sección 4) y mantuve el layout propio, lo que facilita migrar a otra biblioteca.
