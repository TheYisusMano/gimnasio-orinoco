# DESIGN.md — Gimnasio Orinoco (Propuesta Suizo Técnico / Atlético Minimalista)

## Mundo Visual y Dirección de Arte
Sistema gráfico suizo técnico y atlético minimalista (rama `propuesta-suizo-tecnico`): retícula estructural expuesta con líneas finas de `1px`, papel mineral claro (`#F5F6F2`), verde bosque (`#18452C`) extraído del laurel del logo oficial e impronta tabular monoespaciada. Cero ornamentos retro, cero bordes rasgados y conversión inmediata sobre el primer pantallazo.

## Tokens de Color (Modo Claro y Modo Oscuro)
### Modo Claro (Predeterminado)
- `--bg`: `#f5f6f2` (papel mineral técnico)
- `--surface`: `#ffffff` (celdas y tarjetas limpias)
- `--surface-alt`: `#ebede7` (celdas secundarias)
- `--grid-line`: `#c8cfc4` (divisores de retícula de `1px`)
- `--ink`: `#111612` (grafito profundo; contraste `> 15:1`)
- `--ink-muted`: `#475249` (contraste `> 7.5:1`)
- `--forest`: `#18452c` / hover `#10311e` (verde bosque del emblema; CTA y resaltado activo)
- `--brick`: `#a63a1e` (acento atlético puntual para insignia de precio `$20`)

### Modo Oscuro (`[data-theme="dark"]`)
- `--bg`: `#0e1310`
- `--surface`: `#141b16`
- `--surface-alt`: `#1a231d`
- `--grid-line`: `#2a372e`
- `--ink`: `#f2f4ee`
- `--ink-muted`: `#b5c0b6`
- `--forest`: `#1f6b41` / hover `#298452` (verde bosque nocturno con texto `#ffffff`, contraste `> 6.2:1`)
- `--brick`: `#c95434`

## Tipografía (`@fontsource` local)
- **Titulares y Display (`h1`, `h2`):** `Archivo` (`700`) con tracking compacto `-0.03em`
- **Cuerpo y UI:** `IBM Plex Sans` (`400 / 500 / 600 / 700`)
- **Datos tabulares, precios, horarios y códigos de zona:** `IBM Plex Mono` (`400 / 500 / 700`)

## Estructura y Orden de Conversión
1. **Cabecera fija en 1 línea:** Emblema verde bosque + navegación directa (`Planes`, `Tabata 18:00`, `5 Zonas`, `1954`) + conmutador `Oscuro / Claro` + CTA `Inscribirme · $20`.
2. **Portada asimétrica `7 / 5`:** Oferta directa `$20/mes con Entrenador Carlos incluido` + Tabata 6:00 PM `+$5` + CTA principal + tira técnica tabular (`$20 / mes`, `18:00 Tabata`, `Est. 1954`) junto a fotografía real de sala.
3. **Tarifas y Reserva WhatsApp:** Tabla técnica de precios y compositor directo de consulta.
4. **Plano Técnico de 5 Zonas:** Mapa CAD interactivo en escritorio y croquis esquemático legible en celular, con foto real de actividades y video real de peso muerto.
5. **Legado `1954`, Comunidad y Pie:** Historia verificada, compartir navideño, video de barra olímpica, norma visible de 1h30 y logo oficial a color.
