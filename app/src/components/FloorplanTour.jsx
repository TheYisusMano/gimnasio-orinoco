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
        { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out' }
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
        className={`swiss-room ${className} ${isActive ? 'is-active' : ''}`}
      >
        <span className="swiss-room-code">Z-{r.code}</span>
        <strong className="swiss-room-name">{r.shortName}</strong>
        <span className="swiss-room-tag">{r.mobileTag}</span>
      </button>
    );
  };

  return (
    <section id="recorrido" className="tour-section" aria-labelledby="tour-heading">
      <div className="container">
        <div className="section-bar">
          <h2 id="tour-heading" className="swiss-section-title">
            Plano técnico · 5 zonas
          </h2>
          <span className="mono-tag">SELECCIONA UN AMBIENTE PARA INSPECCIONAR</span>
        </div>

        <div className="swiss-zone-tabs" role="tablist" aria-label="Zonas del gimnasio">
          {FLOORPLAN_ZONES.map((z) => {
            const isSelected = z.id === zone.id;
            return (
              <button
                key={z.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`swiss-zone-tab ${isSelected ? 'is-active' : ''}`}
                onClick={() => onSelectZone(z.id)}
              >
                <span className="mono-code">Z-{z.code}</span>
                <span>{z.shortName}</span>
              </button>
            );
          })}
        </div>

        <div className="swiss-tour-grid">
          <div className="swiss-blueprint-panel">
            {/* Mobile clean legible grid */}
            <div className="swiss-mobile-croquis" role="group" aria-label="Mapa de cinco zonas">
              <div className="swiss-croquis-top">
                <button
                  type="button"
                  onClick={() => onSelectZone('banos')}
                  aria-pressed={zone.id === 'banos'}
                  className={`swiss-room is-bath ${zone.id === 'banos' ? 'is-active' : ''}`}
                >
                  <span className="swiss-room-code">Z-05</span>
                  <strong className="swiss-room-name">Baño 1 · Baño 2</strong>
                  <span className="swiss-room-tag">Cabinas superiores</span>
                </button>
              </div>
              <div className="swiss-croquis-body">
                {renderSchematicRoom('actividades', 'is-activities')}
                <div className="swiss-croquis-center">
                  {renderSchematicRoom('tren-superior', 'is-upper')}
                  {renderSchematicRoom('tren-inferior', 'is-lower')}
                </div>
                {renderSchematicRoom('recepcion', 'is-reception')}
              </div>
            </div>

            {/* Desktop CAD drafting plate */}
            <div className="swiss-cad-wrap">
              <img
                src="./assets/plates/floorplan-full.png"
                alt="Plano arquitectónico de las cinco zonas de Gimnasio Orinoco"
                className="swiss-cad-img"
              />
              {FLOORPLAN_ZONES.map((z) => {
                const isSelected = z.id === zone.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    aria-label={`Seleccionar ${z.name}`}
                    aria-pressed={isSelected}
                    className={`swiss-hotspot ${isSelected ? 'is-active' : ''}`}
                    style={z.coords}
                    onClick={() => onSelectZone(z.id)}
                  >
                    <span className="sr-only">{z.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="swiss-cad-footer">
              <span>PLANO REAL DE PLANTA · ESCALA 5 ZONAS</span>
              <span>TOCA PARA INSPECCIONAR</span>
            </div>
          </div>

          <aside
            ref={detailPanelRef}
            className="swiss-inspector-panel"
            aria-live="polite"
            aria-label={`Detalles de ${zone.name}`}
          >
            <div className="inspector-head">
              <span className="mono-label">
                ZONA {zone.code} · {activeIndex + 1} / {FLOORPLAN_ZONES.length}
              </span>
              <div className="inspector-stepper">
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => handleStep(-1)}
                  aria-label="Zona anterior"
                >
                  <ChevronLeft size={17} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => handleStep(1)}
                  aria-label="Siguiente zona"
                >
                  <ChevronRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>

            <h3 className="inspector-heading">{zone.name}</h3>
            <p className="inspector-meta">
              <Dumbbell size={15} aria-hidden="true" />
              <span>{zone.role}</span>
            </p>
            <p className="inspector-desc">{zone.summary}</p>

            <ul className="inspector-bullets">
              {zone.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="inspector-media">
              {zone.media.kind === 'image' && (
                <figure className="media-fig">
                  <img
                    src={zone.media.src}
                    alt={zone.media.alt}
                    className="inspector-img"
                    loading="eager"
                  />
                  <figcaption className="media-cap">{zone.media.caption}</figcaption>
                </figure>
              )}

              {zone.media.kind === 'video' && (
                <div className="media-vid-box">
                  <video
                    ref={videoRef}
                    src={`${zone.media.src}#t=0.5`}
                    muted={videoMuted}
                    loop
                    playsInline
                    preload="auto"
                    className="inspector-vid"
                    onPlay={() => setVideoPlaying(true)}
                    onPause={() => setVideoPlaying(false)}
                  />
                  <div className="vid-bar">
                    <button type="button" className="vid-btn" onClick={toggleVideo}>
                      {videoPlaying ? (
                        <>
                          <Pause size={14} aria-hidden="true" />
                          <span>Pausar</span>
                        </>
                      ) : (
                        <>
                          <Play size={14} aria-hidden="true" />
                          <span>Reproducir peso muerto</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className="vid-btn is-icon"
                      onClick={toggleMute}
                      aria-label={videoMuted ? 'Activar audio' : 'Silenciar audio'}
                    >
                      {videoMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    </button>
                  </div>
                  <p className="media-cap">{zone.media.caption}</p>
                </div>
              )}

              {zone.media.kind === 'placeholder' && (
                <div className="media-pending">
                  <Camera size={19} aria-hidden="true" />
                  <div>
                    <strong>{zone.media.label}</strong>
                    <p>{zone.media.note}</p>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
