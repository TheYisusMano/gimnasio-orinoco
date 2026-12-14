import { useState } from 'react';
import { Check, Clock, Copy, MessageCircle, UserCheck } from 'lucide-react';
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
    <section id="tabata" className="pricing-section" aria-labelledby="pricing-heading">
      <div className="container">
        <div className="section-bar">
          <h2 id="pricing-heading" className="swiss-section-title">
            Tarifas claras e inscripción directa
          </h2>
          <span className="mono-tag">SIN MATRÍCULA EXTRA · PESAS Y TABATA</span>
        </div>

        <div className="swiss-pricing-grid">
          <div id="tarifas" className="swiss-matrix-stack">
            {CLUB_PLANS.map((plan, idx) => {
              const isSelected = selectedPlan === plan.id;
              return (
                <article
                  key={plan.id}
                  className={`swiss-matrix-row ${isSelected ? 'is-active' : ''}`}
                >
                  <div className="matrix-num-col">
                    <span className="mono-label">PLAN 0{idx + 1}</span>
                    <div className="matrix-price">{plan.price}</div>
                    <span className="matrix-period">{plan.period}</span>
                  </div>

                  <div className="matrix-info-col">
                    <div className="matrix-head">
                      <h3>{plan.name}</h3>
                      <button
                        type="button"
                        className={`matrix-select-btn ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => setSelectedPlan(plan.id)}
                      >
                        {isSelected ? 'Elegido' : 'Seleccionar'}
                      </button>
                    </div>
                    <p className="matrix-summary">{plan.summary}</p>
                    <ul className="matrix-bullets">
                      {plan.bullets.map((b) => (
                        <li key={b}>
                          <Check size={14} aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}

            <div className="swiss-rules-grid">
              <div className="swiss-rule-cell">
                <UserCheck size={18} aria-hidden="true" />
                <div>
                  <strong>Entrenador Carlos incluido</strong>
                  <p>Acompañamiento técnico dentro de tu mensualidad de $20.</p>
                </div>
              </div>
              <div className="swiss-rule-cell">
                <Clock size={18} aria-hidden="true" />
                <div>
                  <strong>Norma de sala: 1h30</strong>
                  <p>Tiempo máximo por sesión para mantener las máquinas fluidas.</p>
                </div>
              </div>
            </div>
          </div>

          <aside id="whatsapp" className="swiss-wa-card" aria-labelledby="wa-title">
            <div className="wa-card-top">
              <span className="mono-label">INSCRIPCIÓN RÁPIDA</span>
              <h3 id="wa-title">Enviar consulta por WhatsApp</h3>
            </div>

            <div className="wa-field">
              <span className="wa-label">Modalidad</span>
              <div className="wa-choice-list" role="radiogroup" aria-label="Elegir modalidad">
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedPlan === 'mensualidad'}
                  className={`wa-choice ${selectedPlan === 'mensualidad' ? 'is-active' : ''}`}
                  onClick={() => setSelectedPlan('mensualidad')}
                >
                  <span>Mensualidad Libre</span>
                  <strong>$20/mes</strong>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedPlan === 'tabata'}
                  className={`wa-choice ${selectedPlan === 'tabata' ? 'is-active' : ''}`}
                  onClick={() => setSelectedPlan('tabata')}
                >
                  <span>Club + Tabata 6:00 PM</span>
                  <strong>$25/mes</strong>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedPlan === 'visita'}
                  className={`wa-choice ${selectedPlan === 'visita' ? 'is-active' : ''}`}
                  onClick={() => setSelectedPlan('visita')}
                >
                  <span>Visitar instalaciones primero</span>
                  <strong>Gratis</strong>
                </button>
              </div>
            </div>

            <div className="wa-field">
              <label htmlFor="athlete-discipline" className="wa-label">
                Objetivo principal
              </label>
              <select
                id="athlete-discipline"
                className="wa-input"
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value)}
              >
                <option value="Fuerza e hipertrofia">Fuerza e hipertrofia</option>
                <option value="Fisicoculturismo competitivo">Fisicoculturismo competitivo</option>
                <option value="Preparación atlética general">Preparación atlética general</option>
                <option value="Tabata 6:00 PM">Tabata 6:00 PM</option>
              </select>
            </div>

            <div className="wa-field">
              <label htmlFor="visitor-name" className="wa-label">
                Tu nombre (opcional)
              </label>
              <input
                id="visitor-name"
                type="text"
                className="wa-input"
                placeholder="Ej. Luis, Mariana..."
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
              />
            </div>

            <div className="wa-preview">
              <span className="mono-label">MENSAJE LISTO</span>
              <p>{composedMessage}</p>
            </div>

            <div className="wa-actions">
              <button type="button" className="wa-btn-copy" onClick={handleCopy}>
                <Copy size={15} aria-hidden="true" />
                <span>{copied ? 'Copiado' : 'Copiar'}</span>
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(composedMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-btn-send"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>Abrir WhatsApp</span>
              </a>
            </div>

            <p className="wa-note">Número oficial pendiente de confirmar con el propietario.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
