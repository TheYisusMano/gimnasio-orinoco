import { useRef, useState } from 'react';
import { CalendarHeart, MapPin, Pause, Play, ShieldCheck, Volume2, VolumeX } from 'lucide-react';

export default function CommunityFooter({ onExploreZones }) {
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
      <div className="seam-band seam-pine-to-terracotta" aria-hidden="true" />

      <section
        id="club"
        className="community-section"
        style={{
          backgroundImage:
            "linear-gradient(var(--clay-wash), var(--clay-wash)), url('./assets/plates/terracotta-texture.png')",
        }}
        aria-labelledby="community-heading"
      >
        <div className="container">
          <div className="legacy-banner">
            <p className="legacy-year" aria-label="Año de fundación 1954">1954</p>
            <div className="legacy-copy">
              <h2 id="community-heading" className="community-title">
                Siete décadas de fuerza y comunidad
              </h2>
              <p className="community-lead">
                El gimnasio más antiguo de la zona. Formamos fisicoculturistas y atletas de
                distintas disciplinas entre pesas clásicas y encuentros como nuestro compartir
                navideño.
              </p>
            </div>
          </div>

          <div className="community-layout">
            <div className="community-editorial">
              <figure className="poster-photo-frame">
                <img
                  src="./assets/source/compartir-navideno.jpg"
                  alt="Atletas y socios de Gimnasio Orinoco celebrando el compartir navideño sobre el césped verde"
                  className="community-photo"
                  loading="lazy"
                />
                <figcaption className="poster-photo-caption">
                  <CalendarHeart size={16} aria-hidden="true" />
                  <span>
                    Compartir navideño en el salón de actividades · Regla visible en muro: máx. 1h30
                    por sesión.
                  </span>
                </figcaption>
              </figure>
            </div>

            <div className="community-media-col">
              <div className="deadlift-card">
                <div className="deadlift-video-shell">
                  <video
                    ref={videoRef}
                    src="./assets/source/peso-muerto.mp4#t=0.5"
                    muted={muted}
                    loop
                    playsInline
                    preload="auto"
                    className="deadlift-video"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                  />
                  <div className="deadlift-overlay-controls">
                    <button type="button" className="deadlift-btn" onClick={togglePlay}>
                      {playing ? (
                        <>
                          <Pause size={15} aria-hidden="true" />
                          <span>Pausar</span>
                        </>
                      ) : (
                        <>
                          <Play size={15} aria-hidden="true" />
                          <span>Reproducir</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className="deadlift-btn is-square"
                      onClick={toggleMute}
                      aria-label={muted ? 'Activar audio' : 'Silenciar audio'}
                    >
                      {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>
                  </div>
                </div>
                <p className="deadlift-caption">
                  Peso muerto real en zona de Tren Inferior.
                </p>
              </div>

              <div className="carlos-callout">
                <div className="carlos-header">
                  <ShieldCheck size={18} aria-hidden="true" />
                  <h3>Entrenador Carlos</h3>
                </div>
                <p>Guía técnica en barras y máquinas incluida dentro de tu mensualidad de $20.</p>
                <button type="button" className="carlos-zone-link" onClick={onExploreZones}>
                  Ver Tren Inferior en el plano
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="club-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <img
              src="./assets/source/logo-orinoco.png"
              alt="Logo oficial de Gimnasio Orinoco"
              className="footer-original-logo"
            />
            <div>
              <p className="footer-title">Gimnasio Orinoco</p>
              <p className="footer-sub">Desde 1954 · Hierro clásico y comunidad real.</p>
            </div>
          </div>

          <div className="footer-info-col">
            <h3 className="footer-col-heading">Por confirmar</h3>
            <ul className="footer-pending-list">
              <li>
                <MapPin size={15} aria-hidden="true" />
                <span>Dirección, WhatsApp y horarios semanales</span>
              </li>
              <li>
                <span>Fotos pendientes: fachada, recepción, tren superior y baños</span>
              </li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h3 className="footer-col-heading">Ir a</h3>
            <div className="footer-links">
              <a href="#tarifas">Planes $20 / +$5</a>
              <a href="#recorrido">Recorrido 5 zonas</a>
              <a href="#whatsapp">Reservar cupo</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
