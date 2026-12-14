import { useEffect, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from 'lucide-react';
import gsap from 'gsap';
import { FLOORPLAN_ZONES } from '../data/orinocoData';

export default function FloorplanTour({ activeZoneId, onSelectZone }) {
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoMuted, setVideoMuted] = useState(true);
  const detailPanelRef = useRef(null);
  const videoRef = useRef(null);

  const activeIndex = Math.max(
    0,
    FLOORPLAN_ZONES.findIndex((z) => z.id === activeZoneId)
  );
  const zone = FLOORPLAN_ZONES[activeIndex];
  const zoneById = Object.fromEntries(FLOORPLAN_ZONES.map((z) => [z.id, z]));

  useEffect(() => {
    setVideoPlaying(false);
    const panel = detailPanelRef.current;
    if (!panel) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panel,
        { y: 8, opacity: 0.72 },
        { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
    }, detailPanelRef);

    return () => ctx.revert();
  }, [activeZoneId]);

  const handleStep = (dir) => {
    const nextIdx = (activeIndex + dir + FLOORPLAN_ZONES.length) % FLOORPLAN_ZONES.length;
    onSelectZone(FLOORPLAN_ZONES[nextIdx].id);
  };

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setVideoPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setVideoPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setVideoMuted(vid.muted);
  };

  const renderSchematicRoom = (id, className) => {
    const r = zoneById[id];
    const isActive = r.id === zone.id;
    return (
      <button
        type="button"
        onClick={() => onSelectZone(r.id)}
        aria-pressed={isActive}
        className={`croquis-room ${className} ${isActive ? 'is-active' : ''}`}
      >
        <span className="croquis-room-code">{r.code}</span>
        <strong className="croquis-room-name">{r.shortName}</strong>
        <span className="croquis-room-tag">{r.mobileTag}</span>
      </button>
    );
  };

  return (
    <>
      <div className="seam-band seam-cream-to-pine" aria-hidden="true" />

      <section
        id="recorrido"
        className="tour-section"
        aria-labelledby="tour-heading"
      >
        <div className="container tour-header-row">
          <div className="tour-heading-block">
            <h2 id="tour-heading" className="tour-title">
              Recorre las 5 zonas del club
            </h2>
            <p className="tour-lead">
              Toca cualquier ambiente del plano para conocer dónde entrenas fuerza, pierna y Tabata.
            </p>
          </div>
        </div>

        {/* Quick zone pills */}
        <div className="container zone-pills-bar" role="tablist" aria-label="Zonas del gimnasio">
          {FLOORPLAN_ZONES.map((z) => {
            const isSelected = z.id === zone.id;
            return (
              <button
                key={z.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`zone-tab-btn ${isSelected ? 'is-active' : ''}`}
                onClick={() => onSelectZone(z.id)}
              >
                <span className="zone-tab-code">{z.code}</span>
                <span>{z.shortName}</span>
              </button>
            );
          })}
        </div>

        <div className="container tour-workspace">
          {/* Interactive floorplan board */}
          <div className="blueprint-stage">
            <div className="mobile-croquis-grid" role="group" aria-label="Mapa interactivo de cinco zonas">
              <div className="croquis-top-row">
                <button
                  type="button"
                  onClick={() => onSelectZone('banos')}
                  aria-pressed={zone.id === 'banos'}
                  className={`croquis-room is-bath ${zone.id === 'banos' ? 'is-active' : ''}`}
                >
                  <span className="croquis-room-code">05</span>
                  <strong className="croquis-room-name">Baño 1 · Baño 2</strong>
                  <span className="croquis-room-tag">Cabinas superiores</span>
                </button>
              </div>
              <div className="croquis-main-grid">
                {renderSchematicRoom('actividades', 'is-activities')}
                <div className="croquis-weights-col">
                  {renderSchematicRoom('tren-superior', 'is-upper')}
                  {renderSchematicRoom('tren-inferior', 'is-lower')}
                </div>
                {renderSchematicRoom('recepcion', 'is-reception')}
              </div>
            </div>

            <div className="blueprint-frame is-desktop-plan">
              <img
                src="./assets/plates/floorplan-full.png"
                alt="Plano arquitectónico de las cinco zonas de Gimnasio Orinoco"
                className="blueprint-img"
              />

              {FLOORPLAN_ZONES.map((z) => {
                const isSelected = z.id === zone.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    aria-label={`Seleccionar ${z.name}`}
                    aria-pressed={isSelected}
                    className={`blueprint-hotspot ${isSelected ? 'is-active' : ''}`}
                    style={z.coords}
                    onClick={() => onSelectZone(z.id)}
                  >
                    <span className="sr-only">{z.name}</span>
                  </button>
                );
              })}
            </div>

            <p className="blueprint-footnote">
              Mapa real de las cinco áreas del gimnasio.
            </p>
          </div>

          {/* Station inspector panel */}
          <aside
            ref={detailPanelRef}
            className="zone-inspector"
            aria-live="polite"
            aria-label={`Detalles de ${zone.name}`}
          >
            <div className="inspector-top">
              <span className="inspector-step">
                ZONA {zone.code} · {activeIndex + 1} / {FLOORPLAN_ZONES.length}
              </span>
              <div className="inspector-nav">
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => handleStep(-1)}
                  aria-label="Zona anterior"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => handleStep(1)}
                  aria-label="Siguiente zona"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            <h3 className="inspector-title">{zone.name}</h3>
            <p className="inspector-role">
              <Dumbbell size={15} aria-hidden="true" />
              <span>{zone.role}</span>
            </p>

            <p className="inspector-summary">{zone.summary}</p>

            <ul className="inspector-list">
              {zone.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="inspector-media-box">
              {zone.media.kind === 'image' && (
                <figure className="media-figure">
                  <img
                    src={zone.media.src}
                    alt={zone.media.alt}
                    className="inspector-photo"
                    loading="lazy"
                  />
                  <figcaption className="media-caption">{zone.media.caption}</figcaption>
                </figure>
              )}

              {zone.media.kind === 'video' && (
                <div className="inspector-video-wrap">
                  <video
                    ref={videoRef}
                    src={`${zone.media.src}#t=0.5`}
                    muted={videoMuted}
                    loop
                    playsInline
                    preload="auto"
                    className="inspector-video"
                    onPlay={() => setVideoPlaying(true)}
                    onPause={() => setVideoPlaying(false)}
                  />
                  <div className="video-controls-bar">
                    <button
                      type="button"
                      className="video-ctrl-btn"
                      onClick={toggleVideo}
                    >
                      {videoPlaying ? (
                        <>
                          <Pause size={14} aria-hidden="true" />
                          <span>Pausar video</span>
                        </>
                      ) : (
                        <>
                          <Play size={14} aria-hidden="true" />
                          <span>Ver peso muerto</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className="video-ctrl-btn is-icon"
                      onClick={toggleMute}
                      aria-label={videoMuted ? 'Activar sonido' : 'Silenciar video'}
                    >
                      {videoMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    </button>
                  </div>
                  <p className="media-caption">{zone.media.caption}</p>
                </div>
              )}

              {zone.media.kind === 'placeholder' && (
                <div className="media-placeholder">
                  <Camera size={20} aria-hidden="true" />
                  <div>
                    <p className="placeholder-title">{zone.media.label}</p>
                    <p className="placeholder-note">{zone.media.note}</p>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
