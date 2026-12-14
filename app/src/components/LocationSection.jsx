import { ArrowUpRight, MapPin } from 'lucide-react';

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

          <aside className="swiss-location-map-panel" aria-label="Mapa de ubicación en La Candelaria">
            <iframe
              title="Mapa de Gimnasio Orinoco en Callejón Campo Elías, La Candelaria, Caracas"
              src="https://maps.google.com/maps?q=10.5050106,-66.903668&z=17&output=embed"
              referrerPolicy="no-referrer-when-downgrade"
              className="swiss-google-map"
            />
            <div className="swiss-map-footer">
              <span>CALLEJÓN CAMPO ELÍAS · LA CANDELARIA</span>
              <span>CARACAS 1011 · DESDE 1954</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
