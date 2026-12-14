# DESIGN.md — Gimnasio Orinoco (Propuesta shadcn/ui)

## Mundo Visual y Estructura (`propuesta-shadcn`)
Interfaz moderna de club atlético construida con **Tailwind CSS v4 + shadcn/ui** (`Button`, `Card`, `Badge`, `Tabs`, `Dialog`, `Accordion`, `Input`). Estructura completamente renovada orientada a inscripción inmediata en el primer pantallazo, sin ornamentos retro y con soporte completo claro/oscuro.

## Paleta Semántica (Zinc + Verde Bosque del Club)
- **Claro (`:root`):** `--background: #fafaf8`, `--card: #ffffff`, `--muted: #f3f4f1`, `--foreground: #09090b`, `--muted-foreground: #52525b`, `--accent-brand: #156a3b`.
- **Oscuro (`.dark`):** `--background: #09090b`, `--card: #111214`, `--muted: #1b1c20`, `--foreground: #fafafa`, `--muted-foreground: #a1a1aa`, `--accent-brand: #1d884c`.

## Arquitectura de Secciones
1. **Cabecera en una sola línea** + conmutador de tema + botón **Inscribirme · $20** (abre `EnrollDialog`).
2. **Hero Dual Interactivo (`Tabs` + Media Bento):** selector en vivo `$20` vs `$25 Tabata 6:00 PM` dentro del hero junto al bento visual con foto de sala, compartir navideño y modal de video real (`peso-muerto.mp4`).
3. **Explorador de 5 Zonas (`Tabs` + planta proporcional CSS Grid):** 100% legible tanto en escritorio como en teléfono.
4. **Tabla Comparativa (`$20` vs `$25`):** comparación directa de beneficios y reglas del club.
5. **Comunidad `1954` + `Accordion` de Preguntas Frecuentes + Pie oficial.**
