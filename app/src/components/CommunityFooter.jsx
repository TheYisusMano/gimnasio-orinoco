import { useRef, useState } from 'react';
import { CalendarHeart, MapPin, Pause, Play, ShieldCheck, Volume2, VolumeX } from 'lucide-react';

export default function CommunityFooter({ onExploreLocation }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef(null);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
  };

  return (
    <>
      <section id="club" className="community-section" aria-labelledby="community-heading">
        <div className="container">
          <div className="section-bar">
            <h2 id="community-heading" className="swiss-section-title">
              Comunidad y sala real desde 1954
            </h2>
            <span className="mono-tag">ARCHIVO VERIFICADO DEL CLUB</span>
          </div>

          <div className="swiss-community-grid">
            <div className="community-left-cell">
              <div className="swiss-year-row">
                <span className="swiss-year">1954</span>
                <p className="swiss-year-lead">
                  Más de siete décadas entrenando fisicoculturistas, atletas de múltiples
                  disciplinas y vecinos entre hierro clásico y encuentros como nuestro compartir
                  navideño.
                </p>
              </div>

              <figure className="swiss-gallery-frame">
                <img
                  src="./assets/source/compartir-navideno.jpg"
                  alt="Atletas y socios de Gimnasio Orinoco celebrando el compartir navideño"
                  className="swiss-gallery-img"
                  loading="eager"
                />
                <figcaption className="swiss-gallery-cap">
                  <CalendarHeart size={16} aria-hidden="true" />
                  <span>
                    Compartir navideño en Área de Actividades · Regla visible en muro: máx. 1h30 por
                    sesión.
                  </span>
                </figcaption>
              </figure>
            </div>

            <div className="community-right-cell">
              <div className="swiss-video-panel">
                <div className="swiss-video-shell">
                  <video
                    ref={videoRef}
                    src="./assets/source/peso-muerto.mp4#t=0.5"
                    muted={muted}
                    loop
                    playsInline
                    preload="auto"
                    className="swiss-video-el"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                  />
                  <div className="swiss-video-controls">
                    <button type="button" className="vid-btn" onClick={togglePlay}>
                      {playing ? (
                        <>
                          <Pause size={14} aria-hidden="true" />
                          <span>Pausar</span>
                        </>
                      ) : (
                        <>
                          <Play size={14} aria-hidden="true" />
                          <span>Reproducir</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className="vid-btn is-icon"
                      onClick={toggleMute}
                      aria-label={muted ? 'Activar audio' : 'Silenciar audio'}
                    >
                      {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    </button>
                  </div>
                </div>
                <p className="swiss-video-cap">Peso muerto real en zona de Tren Inferior.</p>
              </div>

              <div className="swiss-carlos-card">
                <div className="carlos-top">
                  <ShieldCheck size={18} aria-hidden="true" />
                  <h3>Entrenador Carlos</h3>
                </div>
                <p>
                  Incluido en tu mensualidad de $20 para guiarte en técnica de barra, máquinas y
                  progresión.
                </p>
                <button type="button" className="btn-swiss-secondary is-full" onClick={onExploreLocation}>
                  Ver ubicación en La Candelaria
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="swiss-footer">
        <div className="container swiss-footer-grid">
          <div className="swiss-footer-brand">
            <img
              src="./assets/source/logo-orinoco.png"
              alt="Logo oficial de Gimnasio Orinoco"
              className="swiss-footer-logo"
            />
            <div>
              <strong>Gimnasio Orinoco</strong>
              <p>Desde 1954 · Hierro clásico, Tabata 6:00 PM y comunidad real.</p>
            </div>
          </div>

          <div className="swiss-footer-col">
            <span className="mono-label">UBICACIÓN Y DATOS</span>
            <ul>
              <li>
                <MapPin size={14} aria-hidden="true" />
                <span>
                  Callejón Campo Elías, La Candelaria, Caracas 1011 — Buena dirección en el corazón
                  de La Candelaria.
                </span>
              </li>
              <li>Pendiente por confirmar: WhatsApp, horarios y fotos pendientes.</li>
            </ul>
          </div>

          <div className="swiss-footer-col">
            <span className="mono-label">ACCESOS</span>
            <nav className="swiss-footer-links" aria-label="Pie de página">
              <a href="#tarifas">Planes $20 / +$5</a>
              <a href="#ubicacion">Ubicación La Candelaria</a>
              <a href="#whatsapp">Inscribirme por WhatsApp</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
