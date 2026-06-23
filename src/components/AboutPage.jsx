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
            ? 'Der SAIFE Konfigurator ist ein rein statisches Hilfsmittel zur Prompt-Erstellung und muss nicht in Schulklassen oder Server-Umgebungen deployed werden. Die mit diesem Konfigurator generierten Prompts wurden bisher nicht systematisch in Schulklassen getestet. KI-Modelle sind probabilistisch und können Instruktionen gelegentlich ignorieren. Die generierten Prompts sind keine technische Garantie für Sicherheit, sondern ein pädagogischer Startpunkt. Setzen Sie die damit betriebenen Modelle nur in DSGVO-konformen Umgebungen (mit AVV) ein.' 
            : 'The SAIFE Configurator is a static tool for prompt generation and does not need to be deployed in classroom or server environments. The prompts generated here have not yet been systematically tested in classrooms. AI models are probabilistic and may occasionally ignore instructions. The generated prompts are not a technical guarantee of safety, but rather an educational starting point. Only deploy the models running these prompts in GDPR-compliant environments (with a DPA/AVV).'}
        </div>
      </div>

      <p className="about-intro-acronym" style={{ fontStyle: 'italic', marginBottom: '2rem', color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.6' }}>
        {lang === 'de'
          ? 'SAIFE steht für „Safe AI Framework for Education“. Der Hauptzweck aller SAIFE-Tools ist es, das Potenzial künstlicher Intelligenz in Schulen und Klassenzimmern sicher nutzbar zu machen.'
          : 'SAIFE stands for "Safe AI Framework for Education". The main purpose of all SAIFE tools is to safely unlock the potential of artificial intelligence in schools and classrooms.'}
      </p>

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
