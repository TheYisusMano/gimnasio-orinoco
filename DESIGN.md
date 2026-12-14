# DESIGN.md — Gimnasio Orinoco

## Mundo Visual y Dirección de Arte
Cartel impreso analógico de gimnasio clásico (referencia décadas 1954–1980): papel crema envejecido, tinta terracota con textura de grano, ocre cálido para relieve tridimensional y verde pino profundo de salón histórico. Sin modo oscuro por defecto, sin vidrio decorativo ni degradados sobre texto.

## Tokens de Color
- `--paper`: `#f6e8d7` (fondo principal de papel cálido)
- `--paper-card`: `#fff6ea` (tarjetas de boletas y compositor WhatsApp)
- `--terracotta`: `#ad3d1e` (banda histórica 1954, comunidad y columnas de precio; contraste WCAG AA >= 5.8:1 con texto claro)
- `--terracotta-btn`: `#a6391b` / hover `#8c2e13` (CTA principal sobre foto)
- `--ochre`: `#e49a44` (sombras 3D en `ORINOCO` y `1954`, resaltado activo del plano CAD)
- `--pine`: `#192d21` (botón WhatsApp superior, acento de selección y pie)
- `--pine-floor`: `#1f3526` (fondo de la mesa arquitectónica del recorrido)
- `--pine-ink`: `#1e2314` (tinta principal sobre papel crema; contraste > 10:1)
- `--cream`: `#f5e6d6` (tipografía clara sobre terracota y pino profundo)

## Modo Oscuro (`[data-theme="dark"]`)
Conmutable desde la cabecera (`Oscuro` / `Claro`, persistido en `localStorage`). Adapta la paleta analógica a una atmósfera nocturna de hierro y pino (`--paper: #171d18`, `--paper-card: #1f2720`, `--terracotta: #8f3016`, `--pine-floor: #131f17`, tinta `--pine-ink: #f3e7d6` y acento `--ochre-soft: #efc27c`), manteniendo las costuras de papel rasgado y contraste `>= 4.5:1`.

## Tipografía y Jerarquía (`@fontsource` local)
- **Display monumental (`ORINOCO`):** `Titan One` (`400`, sombra desplazada ocre + terracota)
- **Editorial / Subtítulos de sección:** `Bree Serif` (`400`)
- **Numerales y micro-códigos (`1954`, `ZONA 01`..`05`):** `Barlow Condensed` (`400 / 500 / 700`)
- **Cuerpo y controles:** `Archivo` (`400 / 600 / 700`), medida máxima de lectura `<= 58ch`–`65ch` en secciones de lectura.

## Elevación y Ritmo
- Bordes sólidos de `1.5px` como única declaración de elevación (cero combinación simultánea de borde + sombra difusa).
- Costuras horizontales de papel rasgado entre bandas (`hero` -> `1954` -> `Recorrido pino` -> `Tarifas crema` -> `Comunidad terracota`).
- Cero etiquetas *eyebrow/kicker* encima de títulos y cero filas simétricas de tres tarjetas idénticas.

## Activos y Veracidad
- `public/assets/plates/brand-emblem.png`: versión monocromática en terracota extraída del logo oficial (`assets/source/logo-orinoco.png`) para el encabezado.
- `public/assets/source/logo-orinoco.png`: logo oficial a color en el pie de página.
- `public/assets/plates/floorplan-full.png` + `public/assets/source/croquis-orinoco.png`: plano CAD de 5 zonas y vista conmutable al croquis dibujado original.
- `public/assets/source/compartir-navideno.jpg` y `public/assets/source/peso-muerto.mp4`: contenido audiovisual real del club integrados en el recorrido y en comunidad.
- Cero testimonios ficticios, dirección ni teléfono inventados; los campos por confirmar se muestran explícitamente como pendientes.
