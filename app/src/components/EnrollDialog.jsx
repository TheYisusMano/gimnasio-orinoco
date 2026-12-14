import { useEffect, useState } from 'react';
import { Copy, MessageCircle, Check } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { WHATSAPP_MESSAGES } from '@/data/orinocoData';

export default function EnrollDialog({ open, onOpenChange, initialPlan = 'tabata' }) {
  const [plan, setPlan] = useState(initialPlan);
  const [goal, setGoal] = useState('Fuerza e hipertrofia');
  const [name, setName] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPlan(initialPlan);
  }, [initialPlan]);

  const message = `${name.trim() ? `Soy ${name.trim()}. ` : ''}${
    WHATSAPP_MESSAGES[plan] || WHATSAPP_MESSAGES.tabata
  } Objetivo: ${goal}.`;

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="mb-1">
            <Badge variant="brand">Inscripción directa · Desde 1954</Badge>
          </div>
          <DialogTitle>Reserva tu cupo en Gimnasio Orinoco</DialogTitle>
          <DialogDescription>
            Elige tu plan y prepara tu mensaje listo para WhatsApp en segundos.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          <div className="space-y-2">
            <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Modalidad
            </span>
            <div className="grid gap-2">
              {[
                { id: 'mensualidad', label: 'Mensualidad Libre · Carlos incluido', price: '$20/mes' },
                { id: 'tabata', label: 'Club + Tabata diario 6:00 PM', price: '$25/mes' },
                { id: 'visita', label: 'Conocer instalaciones primero', price: 'Consulta' },
              ].map((item) => {
                const active = plan === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPlan(item.id)}
                    className={`flex min-h-11 items-center justify-between rounded-lg border px-3.5 text-left text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-accent-brand bg-accent-brand text-white'
                        : 'border-border bg-muted/60 text-foreground hover:bg-muted'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs">{item.price}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="enroll-goal" className="block text-xs font-semibold text-foreground">
                Objetivo
              </label>
              <select
                id="enroll-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="flex h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="Fuerza e hipertrofia">Fuerza e hipertrofia</option>
                <option value="Fisicoculturismo competitivo">Fisicoculturismo competitivo</option>
                <option value="Preparación atlética general">Preparación atlética general</option>
                <option value="Tabata 6:00 PM">Tabata 6:00 PM</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="enroll-name" className="block text-xs font-semibold text-foreground">
                Tu nombre (opcional)
              </label>
              <Input
                id="enroll-name"
                placeholder="Ej. Luis, Mariana..."
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          <div className="rounded-lg border border-border bg-muted p-3.5">
            <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Vista previa del mensaje
            </span>
            <p className="mt-1 text-sm leading-relaxed text-foreground">{message}</p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button type="button" variant="outline" className="sm:w-1/3" onClick={copyMessage}>
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              <span>{copied ? 'Copiado' : 'Copiar'}</span>
            </Button>
            <Button asChild variant="accent" className="sm:flex-1">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>Abrir en WhatsApp</span>
              </a>
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            Número oficial de WhatsApp pendiente de confirmar con Gimnasio Orinoco.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
