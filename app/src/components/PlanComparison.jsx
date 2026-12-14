import { Check, Minus } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { COMPARISON_ROWS } from '@/data/orinocoData';

export default function PlanComparison({ onSelectEnroll }) {
  return (
    <section id="planes" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <Card className="overflow-hidden">
        <CardHeader className="border-b border-border bg-muted/40">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-2xl sm:text-3xl">
                Compara tus dos opciones reales
              </CardTitle>
              <CardDescription className="mt-1 text-base">
                El precio más económico de la zona desde 1954, sin matrícula oculta ni letras
                pequeñas.
              </CardDescription>
            </div>
            <Badge variant="brand">TABATA TODOS LOS DÍAS 6:00 PM</Badge>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {/* Mobile stacked comparison cards so $20 and $25 never clip horizontally at 390px */}
          <div className="grid gap-4 p-4 md:hidden">
            {[
              {
                id: 'mensualidad',
                title: 'Mensualidad Libre',
                price: '$20',
                period: '/ mes',
                key: 'libre',
                highlight: false,
              },
              {
                id: 'tabata',
                title: 'Club + Tabata 6 PM',
                price: '$25',
                period: '/ mes (+$5)',
                key: 'tabata',
                highlight: true,
              },
            ].map((tier) => (
              <div
                key={tier.id}
                className={`rounded-xl border p-4 ${
                  tier.highlight ? 'border-accent-brand bg-accent-brand/5' : 'border-border bg-card'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2 border-b border-border pb-3">
                  <strong className="font-display text-lg font-bold text-foreground">
                    {tier.title}
                  </strong>
                  <div className="flex items-baseline gap-1">
                    <span
                      className={`font-display text-2xl font-black ${
                        tier.highlight ? 'text-accent-brand' : 'text-foreground'
                      }`}
                    >
                      {tier.price}
                    </span>
                    <span className="text-xs text-muted-foreground">{tier.period}</span>
                  </div>
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  {COMPARISON_ROWS.map((row) => {
                    const included = row[tier.key];
                    return (
                      <li key={row.feature} className="flex items-start gap-2.5">
                        {included ? (
                          <Check size={16} className="mt-0.5 shrink-0 text-accent-brand" aria-hidden="true" />
                        ) : (
                          <Minus size={16} className="mt-0.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                        )}
                        <span className={included ? 'text-foreground' : 'text-muted-foreground'}>
                          {row.feature}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* Desktop comparison table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/20">
                  <th className="p-4 sm:p-5 font-semibold text-foreground">Qué incluye</th>
                  <th className="p-4 sm:p-5 text-center font-semibold text-foreground">
                    <span className="block font-display text-2xl font-black">$20</span>
                    <span className="text-xs font-medium text-muted-foreground">
                      Mensualidad Libre
                    </span>
                  </th>
                  <th className="bg-accent-brand/10 p-4 sm:p-5 text-center font-semibold text-foreground">
                    <span className="block font-display text-2xl font-black text-accent-brand">
                      $25
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">
                      Club + Tabata 6 PM (+$5)
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="border-b border-border last:border-b-0">
                    <td className="p-4 sm:px-5 font-medium text-foreground">{row.feature}</td>
                    <td className="p-4 text-center">
                      {row.libre ? (
                        <Check
                          size={18}
                          className="mx-auto text-accent-brand"
                          aria-label="Incluido"
                        />
                      ) : (
                        <Minus
                          size={18}
                          className="mx-auto text-muted-foreground"
                          aria-label="No incluido"
                        />
                      )}
                    </td>
                    <td className="bg-accent-brand/5 p-4 text-center">
                      {row.tabata ? (
                        <Check
                          size={18}
                          className="mx-auto text-accent-brand"
                          aria-label="Incluido"
                        />
                      ) : (
                        <Minus
                          size={18}
                          className="mx-auto text-muted-foreground"
                          aria-label="No incluido"
                        />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 border-t border-border bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <p className="text-xs text-muted-foreground">
              Norma visible en las paredes del club: máximo 1 hora y media por sesión.
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button type="button" variant="outline" onClick={() => onSelectEnroll('mensualidad')}>
                Elegir Mensualidad ($20)
              </Button>
              <Button type="button" variant="accent" onClick={() => onSelectEnroll('tabata')}>
                Elegir Club + Tabata ($25)
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
