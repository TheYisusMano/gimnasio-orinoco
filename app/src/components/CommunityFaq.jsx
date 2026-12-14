import { ShieldCheck, CalendarHeart, MapPin } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CLUB_FAQ } from '@/data/orinocoData';

export default function CommunityFaq({ onOpenEnroll }) {
  return (
    <>
      <section id="comunidad" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Coach Carlos + 1954 Heritage Card */}
          <Card className="overflow-hidden lg:col-span-5">
            <div className="flex items-center justify-between gap-4 border-b border-border bg-muted/50 px-6 py-6">
              <div>
                <p className="font-display text-5xl font-black tracking-tight text-foreground">
                  1954
                </p>
                <p className="mt-1 text-sm font-medium text-accent-brand">
                  7 décadas entrenando fuerza real
                </p>
              </div>
              <img
                src="./assets/plates/brand-emblem-forest.png"
                alt="Emblema clásico de Gimnasio Orinoco"
                loading="eager"
                className="h-24 w-24 shrink-0 object-contain dark:brightness-[2.6]"
              />
            </div>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle>Hierro clásico y Entrenador Carlos</CardTitle>
                <Badge variant="outline" className="font-mono">
                  CARLOS INCLUIDO
                </Badge>
              </div>
              <CardDescription className="text-sm leading-relaxed">
                Un club abierto desde 1954 donde fisicoculturistas, atletas y vecinos entrenan sin
                poses y comparten celebraciones como el compartir navideño.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/50 p-3">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-accent-brand" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-foreground">
                  <strong>Entrenador Carlos incluido:</strong> acompañamiento directo en barras y
                  máquinas sin cobro adicional dentro de tu mensualidad de $20.
                </p>
              </div>
              <div className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/50 p-3">
                <CalendarHeart size={18} className="mt-0.5 shrink-0 text-accent-brand" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-foreground">
                  <strong>Dinámicas todo el año:</strong> compartir navideño y comunidad cercana en
                  el Área de Actividades.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Interactive shadcn FAQ Accordion */}
          <Card className="lg:col-span-7">
            <CardHeader className="border-b border-border bg-muted/40">
              <CardTitle className="text-2xl">Preguntas frecuentes</CardTitle>
              <CardDescription className="text-sm">
                Todo lo que necesitas saber antes de acercarte o escribirnos por WhatsApp.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <Accordion type="single" collapsible defaultValue="carlos">
                {CLUB_FAQ.map((item) => (
                  <AccordionItem key={item.id} value={item.id}>
                    <AccordionTrigger>{item.q}</AccordionTrigger>
                    <AccordionContent>{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              <div className="mt-6 flex flex-col gap-3 rounded-lg border border-border bg-muted/50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">¿Listo para empezar?</p>
                  <p className="text-xs text-muted-foreground">
                    Mensualidad desde $20/mes o $25/mes con Tabata diario 6:00 PM.
                  </p>
                </div>
                <Button type="button" variant="accent" onClick={() => onOpenEnroll('tabata')}>
                  Inscribirme ahora
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3.5">
            <img
              src="./assets/source/logo-orinoco.png"
              alt="Logo oficial de Gimnasio Orinoco"
              className="h-14 w-14 rounded-lg border border-border bg-white p-1 object-contain"
            />
            <div>
              <p className="font-display text-base font-bold text-foreground">Gimnasio Orinoco</p>
              <p className="text-xs text-muted-foreground">
                Abierto desde 1954 · Hierro clásico, Tabata 6:00 PM y comunidad.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2 text-xs text-muted-foreground">
            <MapPin size={15} className="mt-0.5 shrink-0 text-accent-brand" aria-hidden="true" />
            <span>
              <strong className="text-foreground">Callejón Campo Elías, La Candelaria, Caracas 1011</strong>{' '}
              · Excelente dirección y fácil acceso en La Candelaria.{' '}
              <a
                href="https://maps.google.com/?q=10.5050106,-66.903668"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent-brand underline underline-offset-4"
              >
                Abrir ubicación
              </a>
              <span className="mt-0.5 block">
                Pendiente: WhatsApp, horario semanal y fotos de fachada, recepción, tren superior y
                baños.
              </span>
            </span>
          </div>

          <Button type="button" variant="outline" onClick={() => onOpenEnroll('mensualidad')}>
            Consultar por WhatsApp
          </Button>
        </div>
      </footer>
    </>
  );
}
