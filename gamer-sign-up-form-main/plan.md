# Plan — Gamer sign-up form

Checklist personal. Marca cada casilla cuando lo hayas **probado en el navegador**, no solo escrito.

## Sesión 1 — HTML semántico y accesible ✅

- [x] Estructura de dos columnas
- [x] `dl` con pares nombre / estado
- [x] Patrón de campo completo en callsign (label, hint, error, `aria-describedby`)
- [x] `type` correcto en los botones
- [x] Mayúsculas fuera del HTML (se harán con CSS)
- [x] Typo `toogle` → `toggle`
- [x] Label de términos asociado al checkbox (y el "log in" devuelto a su sitio)
- [x] Mensajes de error por campo, con `id`, ocultos y conectados con `aria-describedby`
- [x] Decoración fuera del árbol de accesibilidad (`//` del h1 y `>` de los labels)
- [x] Jerarquía de encabezados: `UNASSIGNED` es un valor; "new operator" es el `h2`
- [x] Arreglar el atributo duplicado del label de términos (línea 105)
- [x] Nombre accesible de los botones del ojo (`aria-label="Show password"`)
- [x] Texto accesible en inglés ("Show password"), coherente con `lang="en"`
- [x] Quitar `action=""` del `<form>`
- [x] `alt` del logo = marca ("NEONCORE")
- [x] 4 segmentos en la barra
- [x] `aria-hidden="true"` en la barra
- [x] Fila para hint/error + palabra (la barra aparte)
- [ ] Ocultar el hint cuando hay error (el diseño lo reemplaza)
- [ ] Estado vacío: ocultar solo la palabra (la barra sí se ve, en neutral-700)
- [x] `name` en todos los inputs
- [x] `autocomplete` en los inputs
- [x] Quitar `maxlength` (la validación avisará)
- [x] `[hidden] { display: none !important }` en el CSS (o `hidden` dejará de ocultar)
- [x] Envolver header + form para poder ocultarlos juntos
- [x] Bloque de éxito dentro de la tarjeta (oculto)
- [x] `id` en el span del callsign del éxito (`success-callsign`)
- [x] Quitar `autocomplete="off"` del checkbox (error del validador)
- [x] Revalidar con el validador (0 mensajes)

## Sesión 2 — CSS base y layout ✅

- [x] Fuentes (Orbitron + JetBrains Mono)
- [x] Variables de color de `style-guide.md`
- [x] Reset / estilos base
- [x] Layout de dos columnas y comportamiento responsive
- [x] Patrón de fondo: solo en desktop (media query), detrás de la tarjeta

## Componentes

- [x] Campos: `.input-div` + `.text-input` (fondo, borde, color, foco, placeholder)
- [x] Hint y mensaje de error (con icono)
- [x] Botón principal (hover y foco incluidos; la sombra difusa es decisión propia)
- [x] Cabecera de la tarjeta + línea separadora
- [x] Grupo de contraseña + botón del ojo (colocado en absoluto, foco hacia dentro)
- [ ] Barra de fuerza: geometría hecha; faltan los 4 niveles y la fila hint/etiqueta
- [ ] Checkbox de términos
- [ ] Esquinas lima de la tarjeta (arriba-izquierda y abajo-derecha)
- [ ] Columna izquierda (opcional según el README)
- [ ] Vista de éxito

## Notas para retomar (revisión del 3 dic)

Medidas sacadas de los diseños:

- Cabecera de la tarjeta: 12px / 16px, `0.16em`, título en `neutral-50`; línea a 12px del texto, color `neutral-700`.
- Tarjeta: contenido a 40px del borde (hoy hay 32px de padding).
- Barra: 4px de alto, 4px de separación, 4 segmentos iguales. Inactivo `neutral-700`; 1 = `red-400`, 2 = `amber-400`, 3 y 4 = `lime-500`.
- Estado de error: borde del input en `red-400`, el hint se sustituye por el mensaje; la barra y la etiqueta siguen visibles.

Responsive pendiente:

- Mobile: la cabecera dice "all required" (texto distinto), "0/5 ready" va junto al logo y la lista `dl` se oculta.

Pendiente / a corregir:

- [ ] `h2` (styles.css línea 52): falta una coma → `'JetBrains Mono', monospace`. Sin ella la declaración es inválida y el h2 sigue en Orbitron.
- [ ] El `h2` global ahora es 12px: la vista de éxito necesitará su propia regla (Orbitron 24px).
- [ ] `.text-input` volvió a `padding: 8px` → mide ~42px y el texto empieza a 8px. Probar `12px 16px`.
- [ ] `.password-group .text-input`: `padding-right: 56px` para que el texto no pase bajo el ojo.
- [ ] `.hint-password-container`: `display: flex`, `justify-content: space-between`, `align-items: center`.
- [ ] `.password-message`: 12px, mayúsculas, `0.16em`, color según el nivel.
- [ ] `font-weight: 700` en el `h2` de la cabecera (el `h1, h2` global pone 800).
- [ ] Hover del input: `neutral-300` en vez de `neutral-400` (medido en el diseño).

## Sesión 3 — Estados visuales

- [x] Hover, focus-visible (inputs, botón, ojo y enlaces)
- [ ] Error (borde, icono, mensaje)
- [ ] Válido (tick)
- [ ] Barra de fuerza (4 niveles)
- [ ] Botón cargando (`Transmitting_`)
- [ ] Vista de éxito

## Sesión 4 — Validación con JS

- [ ] Validar al perder el foco solo si hay contenido
- [ ] Revalidar en cada tecla tras el primer chequeo
- [ ] Reglas de callsign (trim, 3–20, caracteres)
- [ ] Email, contraseña y confirmación
- [ ] Fuerza de contraseña (puntuación 0–4)
- [ ] Mostrar / ocultar contraseñas
- [ ] Enganches (ids/clases) para actualizar la columna izquierda (contador, Operator ID, estados, códigos de error)
- [ ] `novalidate` para que no pelee el navegador

## Sesión 5 — Envío, éxito y accesibilidad

- [ ] Estado de carga y éxito
- [ ] Foco al primer campo inválido
- [ ] Anuncio de "N campos necesitan atención"
- [ ] Foco al encabezado de éxito
- [ ] Regiones `aria-live` donde toque
- [ ] Prueba completa solo con teclado
- [ ] Prueba con lector de pantalla

## Sesión 6 — Cierre

- [ ] README personal con el proceso
- [ ] Publicar (GitHub Pages / Vercel / Netlify)
- [ ] Enviar la solución a Frontend Mentor
