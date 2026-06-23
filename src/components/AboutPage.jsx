import { strings } from '../utils/i18n.js';
import { REFERENCES } from '../data/references.js';

export default function AboutPage({ lang, onBack }) {
  const s = strings[lang];

  return (
    <div className="about-page fade-in">
      <button className="back-btn" onClick={onBack}>
        {s.aboutBack}
      </button>

      <header className="about-header">
        <h1 className="about-title">{s.aboutTitle}</h1>
      </header>

      <div className="safety-badge" style={{ marginBottom: '2rem', borderColor: 'var(--danger)', backgroundColor: 'var(--danger-dim)', color: 'var(--text-primary)' }}>
        <span className="safety-badge-icon">⚠️</span>
        <div>
          <strong>Wichtiger Hinweis / Disclaimer:</strong>
          <br/>
          {lang === 'de' 
            ? 'Dieses Tool wurde bisher nicht systematisch in Schulklassen getestet. KI-Modelle sind probabilistisch und können Instruktionen gelegentlich ignorieren. Die hier generierten Prompts sind keine technische Garantie für Sicherheit, sondern ein pädagogischer Startpunkt. Setzen Sie das Modell nur in DSGVO-konformen Umgebungen (mit AVV) ein.' 
            : 'This tool has not yet been systematically tested in classrooms. AI models are probabilistic and may occasionally ignore instructions. The prompts generated here are not a technical guarantee of safety, but rather an educational starting point. Only deploy the model in GDPR-compliant environments (with a DPA/AVV).'}
        </div>
      </div>

      <section className="about-section">
        <h2>{s.aboutIntroTitle}</h2>
        <p>{s.aboutIntroText}</p>
      </section>

      <section className="about-section">
        <h2>{s.aboutIntentTitle}</h2>
        <p>{s.aboutIntentText}</p>
      </section>

      <section className="about-section">
        <h2>{s.aboutSafetyTitle}</h2>
        <p style={{ whiteSpace: 'pre-line' }}>{s.aboutSafetyText}</p>
      </section>

      <section className="about-section">
        <h2>{s.aboutSourcesTitle}</h2>
        <p>{s.aboutSourcesText}</p>

        <div className="sources-list">
          {Object.entries(REFERENCES).map(([key, data]) => {
            if (!data.citations || data.citations.length === 0) return null;
            return (
              <div key={key} className="source-item">
                <p className="source-concept">
                  <strong>{data.concept[lang]}</strong>
                </p>
                <ul className="source-citations">
                  {data.citations.map((citation, idx) => (
                    <li key={idx}>{citation}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
