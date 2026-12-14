import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import PricingTabata from './components/PricingTabata';
import FloorplanTour from './components/FloorplanTour';
import CommunityFooter from './components/CommunityFooter';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const [activeZoneId, setActiveZoneId] = useState('actividades');
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem('orinoco-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage failure
    }
    return 'light';
  });
  const rootRef = useRef(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('orinoco-theme', theme);
    } catch {
      // ignore storage failure
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-headline, .hero-cta-group', {
          y: 12,
          duration: 0.48,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
        });

        gsap.from('.swiss-matrix-row, .swiss-wa-card', {
          y: 18,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.pricing-section',
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from('.swiss-blueprint-panel, .swiss-inspector-panel', {
          y: 18,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.tour-section',
            start: 'top 84%',
            once: true,
          },
        });
      });

      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener('load', onLoad, { once: true });
      return () => window.removeEventListener('load', onLoad);
    },
    { scope: rootRef }
  );

  const scrollToTarget = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -16 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const jumpToTourZone = (zoneId) => {
    setActiveZoneId(zoneId);
    scrollToTarget('#recorrido');
  };

  return (
    <div ref={rootRef} className="swiss-shell">
      <header className="swiss-header">
        <div className="container swiss-header-grid">
          <a href="#top" className="swiss-brand" aria-label="Inicio Gimnasio Orinoco">
            <img
              src="./assets/plates/brand-emblem-forest.png"
              alt="Emblema Gimnasio Orinoco"
              className="swiss-emblem"
            />
            <span className="swiss-brand-text">
              <strong>ORINOCO</strong>
              <span className="mono-meta">EST. 1954</span>
            </span>
          </a>

          <nav className="swiss-nav" aria-label="Navegación principal">
            <a href="#tarifas" className="swiss-nav-link">Planes $20</a>
            <a href="#tabata" className="swiss-nav-link">Tabata 18:00</a>
            <a href="#recorrido" className="swiss-nav-link">5 Zonas</a>
            <a href="#club" className="swiss-nav-link">Comunidad</a>
          </nav>

          <div className="swiss-header-actions">
            <button
              type="button"
              className="swiss-theme-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
            >
              {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
              <span className="swiss-theme-label">{theme === 'dark' ? 'Claro' : 'Oscuro'}</span>
            </button>
            <a
              href="#whatsapp"
              className="swiss-header-cta"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#whatsapp');
              }}
            >
              Inscribirme · $20
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Swiss Asymmetric Grid Hero — Direct $20 Offer + Carlos + Immediate Action */}
        <section className="swiss-hero" aria-label="Presentación e inscripción">
          <div className="container swiss-hero-grid">
            <div className="hero-primary-cell">
              <h1 className="hero-headline">
                Entrena desde <span className="accent-forest">$20 al mes</span> con Carlos incluido.
              </h1>

              <p className="hero-sublead">
                Gimnasio Orinoco, abierto desde 1954: el club de hierro más antiguo y económico de
                la zona. Múltiples máquinas, entrenamiento para fisicoculturistas o atletas y clase
                diaria de <strong>Tabata a las 6:00 PM (+$5)</strong>.
              </p>

              <div className="hero-cta-group">
                <a
                  href="#whatsapp"
                  className="btn-swiss-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget('#whatsapp');
                  }}
                >
                  <span>Inscribirme ahora</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a
                  href="#recorrido"
                  className="btn-swiss-secondary"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget('#recorrido');
                  }}
                >
                  Ver plano de 5 zonas
                </a>
              </div>

              <div className="hero-metrics-grid" aria-label="Resumen de club y tarifas">
                <div className="metric-cell">
                  <span className="mono-label">MENSUALIDAD</span>
                  <strong className="metric-val">$20 / mes</strong>
                  <span className="metric-note">Entrenador Carlos incluido</span>
                </div>
                <div className="metric-cell">
                  <span className="mono-label">TABATA DIARIO</span>
                  <strong className="metric-val">18:00 (+$5)</strong>
                  <span className="metric-note">Todos los días · Área verde</span>
                </div>
                <div className="metric-cell">
                  <span className="mono-label">TRAYECTORIA</span>
                  <strong className="metric-val">Desde 1954</strong>
                  <span className="metric-note">Regla: máx. 1h30 por sesión</span>
                </div>
              </div>
            </div>

            <div className="hero-visual-cell">
              <div className="swiss-photo-frame">
                <img
                  src="./assets/plates/hero-photo.png"
                  alt="Atletas entrenando con hierro clásico y barras en Gimnasio Orinoco"
                  className="swiss-hero-photo"
                />
              </div>
              <div className="hero-photo-meta">
                <span>SALA PRINCIPAL · HIERRO Y MÁQUINAS</span>
                <span>05 ZONAS ACTIVAS</span>
              </div>
            </div>
          </div>
        </section>

        <PricingTabata />
        <FloorplanTour activeZoneId={activeZoneId} onSelectZone={setActiveZoneId} />
        <CommunityFooter onExploreZones={() => jumpToTourZone('tren-inferior')} />
      </main>
    </div>
  );
}
