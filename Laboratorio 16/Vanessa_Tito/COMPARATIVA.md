# Matriz comparativa y decisión técnica

| Dimensión | CSS nativo | Bootstrap | Tailwind CSS | Material 3 + Web |
|-----------|-----------|-----------|--------------|------------------|
| Forma de trabajo | Reglas propias | Clases/componentes | Utilidades | Tokens y componentes |
| Tema | Variables personalizadas | Variables y ajustes | Tema/utilidades | Roles semánticos |
| Responsive | Grid/Flex propio | Rejilla del framework | Variantes de utilidad | CSS propio + M3 |
| Dependencias | Mínimas | CSS/JS del framework | Compilación local | Paquete web components |
| Punto de atención | Mantenimiento manual | Sobrescrituras | Densidad de clases | Soporte de biblioteca |

## Decisión argumentada (borrador para completar con tus pruebas)
1. **30 pantallas, colores y estados uniformes:** Material 3 con tokens (o CSS nativo con variables bien organizadas), porque un cambio de rol se propaga a todo sin tocar cada selector.
2. **Angular, soporte a largo plazo u offline:** con soporte a largo plazo pesa en contra una biblioteca en mantenimiento; conviene CSS nativo con tokens propios o una librería con respaldo activo. Offline: todo se empaqueta con Vite, sin CDN.
3. **Beneficio de los tokens:** el tema oscuro se logró redefiniendo ~12 variables, sin reescribir `.tarjeta`, botones ni diálogo.
4. **Riesgo aceptado:** dependencias sin nuevas versiones o correcciones; se mitiga aislando ajustes y fijando versiones con `package-lock.json`.
5. **Accesibilidad que sigue dependiendo del equipo:** contraste de pares de colores, foco visible, orden de tabulación, mensajes de estado, zoom 200 % y movimiento reducido.
