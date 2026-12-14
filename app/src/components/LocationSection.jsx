import { ArrowUpRight, Check, Clock, MapPin } from 'lucide-react';

const CLUB_SPACES = [
  {
    code: '01',
    area: 'Área de Actividades',
    detail: 'Césped verde para Tabata diario 6:00 PM (+$5) y compartir navideño.',
  },
  {
    code: '02',
    area: 'Tren Superior y Pesas',
    detail: 'Múltiples máquinas guiadas, bancos y mancuernas de hierro clásico.',
  },
  {
    code: '03',
    area: 'Tren Inferior y Pesas',
    detail: 'Barras olímpicas, racks, sentadilla, prensa y discos de hierro fundido.',
  },
  {
    code: '04',
    area: 'Guía en sala',
    detail: 'Entrenador Carlos incluido dentro de tu mensualidad de $20/mes.',
  },
];

export default function LocationSection({ onNavigateWhatsapp }) {
  return (
    <section id="ubicacion" className="location-section" aria-labelledby="location-heading">
      <div className="container">
        <div className="section-bar">
          <h2 id="location-heading" className="swiss-section-title">
            Excelente ubicación en La Candelaria
          </h2>
          <span className="mono-tag">CARACAS · DISTRITO CAPITAL 1011</span>
        </div>

        <div className="swiss-location-grid">
          <div className="swiss-location-card">
            <h3 className="location-address-title">
              <MapPin size={22} className="inline-location-pin" aria-hidden="true" />
              <span>Callejón Campo Elías, La Candelaria, Caracas 1011</span>
            </h3>

            <p className="location-lead">
              Gimnasio Orinoco se encuentra en una muy buena dirección en La Candelaria: un punto
              céntrico, seguro y de fácil acceso para entrenar todos los días con hierro clásico o
              sumarte al Tabata de las 6:00 PM.
            </p>

            <div className="location-meta-strip">
              <div className="location-meta-cell">
                <span className="mono-label">SECTOR</span>
                <strong>Parroquia La Candelaria</strong>
              </div>
              <div className="location-meta-cell">
                <span className="mono-label">MENSUALIDAD BASE</span>
                <strong>$20 / mes con Carlos</strong>
              </div>
              <div className="location-meta-cell">
                <span className="mono-label">NORMA DE SALA</span>
                <strong>Máx. 1h30 por sesión</strong>
              </div>
            </div>

            <div className="location-actions">
              <a
                href="https://maps.google.com/?q=10.5050106,-66.903668"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-swiss-primary"
              >
                <span>Abrir ubicación en Google Maps</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn-swiss-secondary"
                onClick={onNavigateWhatsapp}
              >
                Consultar horario por WhatsApp
              </button>
            </div>
          </div>

          <aside className="swiss-location-specs" aria-label="Equipamiento disponible en la sede">
            <div className="specs-head">
              <strong>Qué encuentras al llegar</strong>
              <span className="mono-tag">4 PUNTOS CLAVE</span>
            </div>

            <ul className="specs-list">
              {CLUB_SPACES.map((item) => (
                <li key={item.code} className="spec-item">
                  <span className="spec-code">{item.code}</span>
                  <div>
                    <strong>{item.area}</strong>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="specs-note">
              <Clock size={16} aria-hidden="true" />
              <span>
                Tabata todos los días a las <strong>6:00 PM</strong> · Baños y recepción disponibles
                al ingreso.
              </span>
            </div>

            <div className="specs-note is-check">
              <Check size={16} aria-hidden="true" />
              <span>
                El gimnasio más antiguo (desde 1954) y más económico de La Candelaria.
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
