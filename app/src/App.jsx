import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Moon, Play, Sun } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import EnrollDialog from '@/components/EnrollDialog';
import FacilityTabs from '@/components/FacilityTabs';
import PlanComparison from '@/components/PlanComparison';
import CommunityFaq from '@/components/CommunityFaq';
import { PLAN_OPTIONS } from '@/data/orinocoData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const [heroPlan, setHeroPlan] = useState('mensualidad');
  const [activeZoneId, setActiveZoneId] = useState('actividades');
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [enrollPlan, setEnrollPlan] = useState('tabata');
  const [videoOpen, setVideoOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return window.localStorage.getItem('orinoco-shadcn-theme') === 'dark';
    } catch {
      return false;
    }
  });

  const rootRef = useRef(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      window.localStorage.setItem('orinoco-shadcn-theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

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

    const tick = (time) => lenis.raf(time * 1000);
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
        gsap.from('.hero-stagger', {
          y: 12,
          duration: 0.45,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform',
        });
      });
      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener('load', onLoad, { once: true });
      return () => window.removeEventListener('load', onLoad);
    },
    { scope: rootRef }
  );

  const openEnroll = (planId = 'tabata') => {
    setEnrollPlan(planId);
    setEnrollOpen(true);
  };

  const scrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -76 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-background text-foreground">
      {/* Minimalist shadcn top navigation */}
      <header className="sticky top-0 z-30 border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-2 shrink-0 sm:gap-2.5">
            <img
              src="./assets/plates/brand-emblem-forest.png"
              alt="Logo Gimnasio Orinoco"
              loading="eager"
              className="h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9 dark:brightness-[2.6]"
            />
            <div className="leading-tight">
              <span className="block whitespace-nowrap font-display text-sm font-extrabold tracking-tight sm:text-base">
                Gimnasio Orinoco
              </span>
              <span className="block font-mono text-[10px] font-medium text-muted-foreground">
                DESDE 1954
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
            <Button asChild variant="ghost" size="sm">
              <a href="#recorrido">5 Zonas</a>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <a href="#planes">Planes $20</a>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <a href="#comunidad">Comunidad</a>
            </Button>
          </nav>

          <div className="flex items-center gap-1.5 shrink-0 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              aria-pressed={darkMode}
              title={darkMode ? 'Modo claro' : 'Modo oscuro'}
            >
              {darkMode ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </Button>
            <Button
              type="button"
              variant="accent"
              size="sm"
              className="sm:h-9 sm:px-4"
              onClick={() => openEnroll(heroPlan)}
            >
              <span className="sm:hidden">Inscribirme</span>
              <span className="hidden sm:inline">Inscribirme · $20</span>
            </Button>
          </div>
        </div>

        {/* Compact mobile quick-links bar so nav stays reachable in 1 line */}
        <div className="flex items-center justify-around border-t border-border px-2 py-1.5 md:hidden">
          <a href="#recorrido" className="px-2 py-1 text-xs font-semibold text-foreground">
            5 Zonas
          </a>
          <a href="#planes" className="px-2 py-1 text-xs font-semibold text-foreground">
            Planes $20
          </a>
          <a href="#comunidad" className="px-2 py-1 text-xs font-semibold text-foreground">
            Tabata 6 PM
          </a>
          <a href="#comunidad" className="px-2 py-1 text-xs font-semibold text-foreground">
            Preguntas
          </a>
        </div>
      </header>

      <main id="top">
        {/* Brand-new Hero Structure: Interactive Plan Configurator + Visual Bento Grid */}
        <section className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left column: Value Hook + Live Plan Tabs + Direct CTA */}
            <div className="space-y-6 lg:col-span-6">
              <div className="hero-stagger space-y-3">
                <h1 className="font-display text-4xl font-black tracking-tight text-foreground sm:text-5xl">
                  Fuerza real desde{' '}
                  <span className="text-accent-brand">$20 al mes</span> con entrenador incluido.
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  El gimnasio más antiguo (desde 1954) y más económico de la zona. Hierro clásico,
                  múltiples máquinas, Entrenador Carlos en sala y Tabata diario a las 6:00 PM.
                </p>
              </div>

              {/* Embedded Interactive shadcn Plan Switcher right above the fold */}
              <Card className="hero-stagger">
                <CardContent className="p-4 sm:p-5">
                  <Tabs value={heroPlan} onValueChange={setHeroPlan}>
                    <TabsList className="w-full grid grid-cols-2">
                      <TabsTrigger value="mensualidad">Mensualidad · $20</TabsTrigger>
                      <TabsTrigger value="tabata">Club + Tabata · $25</TabsTrigger>
                    </TabsList>

                    {PLAN_OPTIONS.map((plan) => (
                      <TabsContent key={plan.id} value={plan.id} className="mt-4 space-y-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-display text-4xl font-black tracking-tight text-foreground">
                              {plan.price}
                            </span>
                            <span className="text-sm font-medium text-muted-foreground">
                              {plan.period}
                            </span>
                          </div>
                          <Badge variant="outline">{plan.badge}</Badge>
                        </div>

                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {plan.summary}
                        </p>

                        <ul className="space-y-1.5">
                          {plan.perks.map((perk) => (
                            <li key={perk} className="flex items-center gap-2 text-sm text-foreground">
                              <Check size={15} className="shrink-0 text-accent-brand" aria-hidden="true" />
                              <span>{perk}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                          <Button
                            type="button"
                            variant="accent"
                            size="lg"
                            className="sm:flex-1"
                            onClick={() => openEnroll(plan.id)}
                          >
                            <span>Quiero inscribirme hoy</span>
                            <ArrowUpRight size={17} aria-hidden="true" />
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            onClick={() => scrollTo('#recorrido')}
                          >
                            Ver 5 zonas
                          </Button>
                        </div>
                      </TabsContent>
                    ))}
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            {/* Right column: Bento Visual Showcase (Main Gym + Community + Playable Video Modal) */}
            <div className="hero-stagger grid gap-3 lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <img
                  src="./assets/plates/hero-photo.png"
                  alt="Sala principal de Gimnasio Orinoco con pesas de hierro y máquinas"
                  loading="eager"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
                  <span className="font-mono font-medium">SALA PRINCIPAL · DESDE 1954</span>
                  <span>Máx. 1h30 por sesión</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="#comunidad"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#comunidad');
                  }}
                  className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-accent-brand"
                >
                  <img
                    src="./assets/source/compartir-navideno.jpg"
                    alt="Compartir navideño en Gimnasio Orinoco"
                    loading="eager"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="border-t border-border px-3 py-2 text-xs font-semibold text-foreground">
                    Compartir navideño y comunidad
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card text-left transition-colors hover:border-accent-brand cursor-pointer"
                >
                  <div className="relative w-full bg-zinc-950">
                    <video
                      src="./assets/source/peso-muerto.mp4#t=0.5"
                      muted
                      playsInline
                      preload="auto"
                      className="aspect-[16/10] w-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-brand text-white">
                        <Play size={16} aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                  <div className="border-t border-border px-3 py-2 text-xs font-semibold text-foreground">
                    Ver video real · Peso muerto
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Tabbed 5-Zone Explorer */}
        <FacilityTabs activeZoneId={activeZoneId} onSelectZone={setActiveZoneId} />

        {/* Section 3: Comparison Matrix ($20 vs $25 Tabata) */}
        <PlanComparison onSelectEnroll={openEnroll} />

        {/* Section 4: 1954 Community Card + Accordion FAQ + Footer */}
        <CommunityFaq onOpenEnroll={openEnroll} />
      </main>

      {/* Interactive WhatsApp Enrollment Dialog */}
      <EnrollDialog
        open={enrollOpen}
        onOpenChange={setEnrollOpen}
        initialPlan={enrollPlan}
      />

      {/* Video Player Modal */}
      <Dialog open={videoOpen} onOpenChange={setVideoOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Entrenamiento real en sala</DialogTitle>
            <DialogDescription>
              Levantamiento de peso muerto con barra olímpica en el área de Tren Inferior.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2 overflow-hidden rounded-lg border border-border bg-zinc-950">
            <video
              src="./assets/source/peso-muerto.mp4"
              controls
              autoPlay
              playsInline
              className="aspect-[9/12] w-full object-cover"
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
