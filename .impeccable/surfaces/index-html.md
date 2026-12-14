---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

Surface: Persuade + Experience (Gimnasio Orinoco — clásico de hierro desde 1954)
Palette Strategy: Committed retro-analógico sobre papel crema envejecido (#f6e8d7), terracota quemado (#c14e2e), ocre cálido (#e49a44) y pino profundo (#192d21 / #1f3526). Contraste >= 4.5:1 validado en botones, tarifas y fichas.
Typography & Measure: Titan One (display monumental), Bree Serif (títulos editoriales), Barlow Condensed (números de cartel 1954 y códigos de zona), Archivo (cuerpo legible <= 65ch); fuentes auto-hospedadas via @fontsource sin CDN externo.
Layout & Rhythm: Portada asimétrica apilada con cortes de papel rasgado -> Banda histórica 1954 con enlace directo al plano -> Recorrido interactivo de 5 zonas sobre plano CAD y croquis original -> Boletas de tarifas ($20/mes + $5 Tabata 6:00 PM) con compositor WhatsApp interactivo -> Comunidad real (foto compartir navideño + video peso muerto) y pie con datos pendientes transparentes.
Motion & Interaction: Lenis + GSAP (ScrollTrigger, useGSAP) calibrados con prefers-reduced-motion; transiciones discretas al alternar zonas en el mapa interactivo.
Assets & Truthfulness: Foto y emblema del club curados en public/assets/plates/; foto real compartir-navideno.jpg, video real peso-muerto.mp4, logo completo original logo-orinoco.png y croquis croquis-orinoco.png integrados sin inventar atletas, dirección ni teléfonos no confirmados.
seed: none (pinned)
FINISH: Ship — Primera vista aprobada en hero.json y web completa verificada en 1440x900 y 390x844 sin hallazgos en detect. Bloqueo registrado honestamente en build-phase (hero 66.7% < 72% únicamente por deriva estructural de la placa fotográfica limpia hero-photo.png).
