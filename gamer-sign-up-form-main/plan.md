# Plan — Gamer sign-up form

Checklist personal. Marca cada casilla cuando lo hayas **probado en el navegador**, no solo escrito.

## Sesión 1 — HTML semántico y accesible (en curso)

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
- [ ] `aria-hidden="true"` en la barra
- [ ] Fila para hint/error + palabra (la barra aparte)
- [ ] Ocultar el hint cuando hay error (el diseño lo reemplaza)
- [ ] Estado vacío: barra y palabra ocultas (devolver el `hidden` a la palabra)
- [x] `name` en todos los inputs
- [x] `autocomplete` en los inputs
- [x] Quitar `maxlength` (la validación avisará)
- [ ] `[hidden] { display: none !important }` en el CSS (o `hidden` dejará de ocultar)
- [x] Envolver header + form para poder ocultarlos juntos
- [x] Bloque de éxito dentro de la tarjeta (oculto)
- [ ] `id` en el span del callsign del éxito (`success-callsign`)
- [ ] Quitar `autocomplete="off"` del checkbox (error del validador)
- [ ] Revalidar con el validador (0 errores)

## Sesión 2 — CSS base y layout

- [ ] Fuentes (Orbitron + JetBrains Mono)
- [ ] Variables de color de `style-guide.md`
- [ ] Clase `.sr-only` (visualmente oculta, accesible para lectores)
- [ ] Reset / estilos base
- [ ] Layout de dos columnas y comportamiento responsive
- [ ] Patrón de fondo (¿toda la página o una columna?)

## Sesión 3 — Estados visuales

- [ ] Hover, focus-visible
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
