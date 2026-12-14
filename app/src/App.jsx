import { useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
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
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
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
        gsap.from('.hero-title', {
          y: 14,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform',
        });

        gsap.from('.club-ticket, .whatsapp-composer', {
          y: 20,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.pricing-grid',
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from('.blueprint-stage, .zone-inspector', {
          y: 22,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.tour-workspace',
            start: 'top 84%',
            once: true,
          },
        });

        gsap.from('.legacy-year', {
          y: 18,
          duration: 0.6,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.community-section',
            start: 'top 86%',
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
      lenisRef.current.scrollTo(el, { offset: -12 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const jumpToTourZone = (zoneId) => {
    setActiveZoneId(zoneId);
    scrollToTarget('#recorrido');
  };

  return (
    <div ref={rootRef} className="orinoco-shell">
      <header
        className="site-header"
        style={{
          backgroundImage:
            "linear-gradient(var(--paper-wash), var(--paper-wash)), url('./assets/plates/paper-texture.png')",
        }}
      >
        <div className="container header-inner">
          <div className="header-top-row">
            <a href="#top" className="brand-lockup" aria-label="Inicio Gimnasio Orinoco">
              <img
                src="./assets/plates/brand-emblem.png"
                alt="Emblema Gimnasio Orinoco"
                className="plate-brand-emblem"
              />
              <span className="brand-wordmark">
                <span>Gimnasio</span>
                <span>Orinoco</span>
              </span>
            </a>

            <nav className="header-nav" aria-label="Navegación principal">
              <a href="#tarifas" className="nav-link">Planes $20</a>
              <a href="#tabata" className="nav-link">Tabata 6 PM</a>
              <a href="#recorrido" className="nav-link">5 Zonas</a>
              <a href="#club" className="nav-link">Desde 1954</a>
            </nav>

            <div className="header-actions">
              <button
                type="button"
                className="theme-toggle-btn"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
                aria-pressed={theme === 'dark'}
                title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
              >
                {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
                <span className="theme-label">{theme === 'dark' ? 'Claro' : 'Oscuro'}</span>
              </button>
              <a href="#whatsapp" className="header-cta">Inscribirme</a>
            </div>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Bold, High-Conversion Above-the-Fold Hero */}
        <section className="hero-banner" aria-label="Portada Gimnasio Orinoco">
          <div className="torn-seam torn-seam-top" aria-hidden="true" />

          <div className="hero-photo-wrap">
            <img
              src="./assets/plates/hero-photo.png"
              alt="Atletas entrenando con hierro clásico sobre césped verde en Gimnasio Orinoco"
              className="plate-hero-photo"
            />
          </div>
          <div className="hero-scrim" aria-hidden="true" />

          <div className="container hero-content">
            <h1 className="hero-title">ORINOCO</h1>

            <p className="hero-hook">
              Entrena desde <strong>$20 al mes</strong> con el Entrenador Carlos incluido
            </p>
            <p className="hero-subcopy">
              El gimnasio más antiguo y económico de la zona desde 1954: múltiples máquinas, hierro
              clásico y clase diaria de <strong>Tabata a las 6:00 PM (+$5)</strong>.
            </p>

            <div className="hero-cta-row">
              <a
                href="#whatsapp"
                className="hero-cta-primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#whatsapp');
                }}
              >
                Quiero inscribirme hoy
              </a>
              <a
                href="#recorrido"
                className="hero-cta-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#recorrido');
                }}
              >
                Recorrer las 5 zonas
              </a>
            </div>

            <div className="hero-proof-bar" aria-label="Datos clave del club">
              <div className="proof-item">
                <span className="proof-val">$20 / mes</span>
                <span className="proof-lbl">Con Carlos incluido</span>
              </div>
              <div className="proof-item">
                <span className="proof-val">Tabata 6:00 PM</span>
                <span className="proof-lbl">Todos los días · +$5</span>
              </div>
              <div className="proof-item">
                <span className="proof-val">Desde 1954</span>
                <span className="proof-lbl">+70 años de fuerza</span>
              </div>
            </div>
          </div>
        </section>

        {/* Step 1 below fold: Clear prices & instant WhatsApp enrollment */}
        <PricingTabata />

        {/* Step 2: Interactive 5-zone club tour (no raw sketch clutter) */}
        <FloorplanTour activeZoneId={activeZoneId} onSelectZone={setActiveZoneId} />

        {/* Step 3: 1954 Legacy + Real Community Proof + Deadlift Reel + Footer */}
        <CommunityFooter onExploreZones={() => jumpToTourZone('tren-inferior')} />
      </main>
    </div>
  );
}
