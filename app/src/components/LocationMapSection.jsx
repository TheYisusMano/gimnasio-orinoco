import { ArrowUpRight, Check, MapPin } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const CLUB_HIGHLIGHTS = [
  'Mensualidad de $20/mes con Entrenador Carlos incluido en sala',
  'Clase Tabata todos los días a las 6:00 PM (+$5/mes)',
  'Múltiples máquinas de tren superior, tren inferior y pesas de hierro',
  'Norma visible de sala: máximo 1 hora y media por sesión',
];

export default function LocationMapSection({ onOpenEnroll }) {
  return (
    <section id="ubicacion" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <Card className="overflow-hidden">
        <CardHeader className="border-b border-border bg-muted/40">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-2xl sm:text-3xl">
                Excelente ubicación en La Candelaria
              </CardTitle>
              <CardDescription className="mt-1 text-base">
                Callejón Campo Elías, Parroquia La Candelaria, Caracas 1011 — céntrica y de fácil
                acceso.
              </CardDescription>
            </div>
            <Badge variant="brand">LA CANDELARIA · CARACAS</Badge>
          </div>
        </CardHeader>

        <CardContent className="p-4 sm:p-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Address + Club Summary */}
            <div className="flex flex-col justify-between space-y-5 lg:col-span-5">
              <div className="space-y-4">
                <div className="rounded-xl border border-border bg-muted/40 p-4">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      size={18}
                      className="mt-0.5 shrink-0 text-accent-brand"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-lg font-bold leading-snug text-foreground">
                        Callejón Campo Elías, La Candelaria
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                        CARACAS 1011 · DISTRITO CAPITAL
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Gimnasio Orinoco se encuentra en una{' '}
                  <strong className="font-semibold text-foreground">
                    muy buena dirección en La Candelaria
                  </strong>
                  : un punto céntrico y práctico cerca de Plaza La Candelaria y Av. Urdaneta para
                  que entrenes constante todos los días.
                </p>

                <ul className="space-y-2.5 pt-1">
                  {CLUB_HIGHLIGHTS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-accent-brand"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row lg:flex-col xl:flex-row">
                <Button asChild variant="accent" size="lg" className="flex-1">
                  <a
                    href="https://maps.google.com/?q=10.5050106,-66.903668"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Abrir en Google Maps</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => onOpenEnroll('tabata')}
                >
                  Inscribirme ahora
                </Button>
              </div>
            </div>

            {/* Real Embedded Google Map */}
            <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-muted/30 lg:col-span-7">
              <iframe
                title="Mapa de Gimnasio Orinoco en Callejón Campo Elías, La Candelaria, Caracas"
                src="https://maps.google.com/maps?q=10.5050106,-66.903668&z=17&output=embed"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[300px] w-full flex-1 border-0 bg-muted sm:min-h-[360px] dark:invert-[0.9] dark:hue-rotate-180 dark:brightness-95"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-card px-4 py-2.5 text-xs text-muted-foreground">
                <span className="font-mono font-medium">
                  CALLEJÓN CAMPO ELÍAS · LA CANDELARIA
                </span>
                <span>Abierto desde 1954</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
