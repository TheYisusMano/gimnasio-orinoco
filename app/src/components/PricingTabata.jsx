import { useState } from 'react';
import { Check, Clock, Copy, MessageCircle, Sparkles, UserCheck } from 'lucide-react';
import { CLUB_PLANS, WHATSAPP_DEFAULT_MESSAGE } from '../data/orinocoData';

export default function PricingTabata() {
  const [selectedPlan, setSelectedPlan] = useState('tabata');
  const [discipline, setDiscipline] = useState('Fuerza e hipertrofia');
  const [visitorName, setVisitorName] = useState('');
  const [copied, setCopied] = useState(false);

  const composedMessage = (() => {
    const base = WHATSAPP_DEFAULT_MESSAGE[selectedPlan] || WHATSAPP_DEFAULT_MESSAGE.tabata;
    const prefix = visitorName.trim() ? `Soy ${visitorName.trim()}. ` : '';
    return `${prefix}${base} Objetivo: ${discipline}.`;
  })();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="tabata"
      className="paper-section"
      style={{
        backgroundImage:
          "linear-gradient(var(--paper-wash), var(--paper-wash)), url('./assets/plates/paper-texture.png')",
      }}
      aria-labelledby="pricing-heading"
    >
      <div className="container pricing-grid">
        <div className="pricing-editorial">
          <h2 id="pricing-heading" className="pricing-title">
            Inscríbete hoy desde $20 al mes
          </h2>
          <p className="pricing-intro">
            El precio más bajo de la zona, con Entrenador Carlos incluido y Tabata todos los días a
            las 6:00 PM.
          </p>

          <div id="tarifas" className="tickets-stack">
            {CLUB_PLANS.map((plan) => (
              <article
                key={plan.id}
                className={`club-ticket ${selectedPlan === plan.id ? 'is-highlighted' : ''}`}
              >
                <div className="ticket-price-col">
                  <span className="ticket-price">{plan.price}</span>
                  <span className="ticket-period">{plan.period}</span>
                </div>
                <div className="ticket-body-col">
                  <h3 className="ticket-name">{plan.name}</h3>
                  <p className="ticket-summary">{plan.summary}</p>
                  <ul className="ticket-bullets">
                    {plan.bullets.map((b) => (
                      <li key={b}>
                        <Check size={14} aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="club-rules-strip">
            <div className="rule-item">
              <UserCheck size={18} aria-hidden="true" />
              <div>
                <strong>Entrenador Carlos incluido</strong>
                <p>Guía en sala incluida dentro de los $20.</p>
              </div>
            </div>
            <div className="rule-item">
              <Clock size={18} aria-hidden="true" />
              <div>
                <strong>Regla: 1h30 por sesión</strong>
                <p>Norma visible en el salón para rotar máquinas.</p>
              </div>
            </div>
          </div>
        </div>

        <aside id="whatsapp" className="whatsapp-composer" aria-labelledby="wa-composer-title">
          <div className="composer-header">
            <Sparkles size={18} aria-hidden="true" />
            <h3 id="wa-composer-title">Reserva tu cupo por WhatsApp</h3>
          </div>
          <p className="composer-subtitle">
            Elige tu plan y envía tu mensaje en un toque.
          </p>

          <div className="composer-field">
            <span className="field-label">Modalidad</span>
            <div className="plan-choice-group" role="radiogroup" aria-label="Elegir plan">
              <button
                type="button"
                role="radio"
                aria-checked={selectedPlan === 'mensualidad'}
                className={`choice-chip ${selectedPlan === 'mensualidad' ? 'is-selected' : ''}`}
                onClick={() => setSelectedPlan('mensualidad')}
              >
                Mensualidad · $20/mes
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={selectedPlan === 'tabata'}
                className={`choice-chip ${selectedPlan === 'tabata' ? 'is-selected' : ''}`}
                onClick={() => setSelectedPlan('tabata')}
              >
                Club + Tabata 6:00 PM · $25/mes
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={selectedPlan === 'visita'}
                className={`choice-chip ${selectedPlan === 'visita' ? 'is-selected' : ''}`}
                onClick={() => setSelectedPlan('visita')}
              >
                Quiero visitar el gimnasio primero
              </button>
            </div>
          </div>

          <div className="composer-field">
            <label htmlFor="athlete-discipline" className="field-label">
              Objetivo
            </label>
            <select
              id="athlete-discipline"
              className="composer-input"
              value={discipline}
              onChange={(e) => setDiscipline(e.target.value)}
            >
              <option value="Fuerza e hipertrofia">Fuerza e hipertrofia</option>
              <option value="Fisicoculturismo competitivo">Fisicoculturismo competitivo</option>
              <option value="Preparación atlética general">Preparación atlética general</option>
              <option value="Tabata 6:00 PM">Tabata 6:00 PM</option>
            </select>
          </div>

          <div className="composer-field">
            <label htmlFor="visitor-name" className="field-label">
              Tu nombre (opcional)
            </label>
            <input
              id="visitor-name"
              type="text"
              className="composer-input"
              placeholder="Ej. Luis, Mariana..."
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
            />
          </div>

          <div className="message-preview-box">
            <span className="preview-tag">Mensaje listo</span>
            <p>{composedMessage}</p>
          </div>

          <div className="composer-actions">
            <button type="button" className="btn-copy-wa" onClick={handleCopy}>
              <Copy size={16} aria-hidden="true" />
              <span>{copied ? 'Copiado' : 'Copiar'}</span>
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(composedMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-open-wa"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Enviar por WhatsApp</span>
            </a>
          </div>

          <p className="composer-honest-note">
            Número de WhatsApp pendiente de confirmar con el gimnasio.
          </p>
        </aside>
      </div>
    </section>
  );
}
