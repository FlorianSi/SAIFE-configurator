import { strings, bundeslaender } from '../utils/i18n.js';
import ReferenceTooltip from './ReferenceTooltip.jsx';
import { bundeslandModules } from '../data/bundeslandModules.js';

const SOCRATES_MIN = 1;
const SOCRATES_MAX = 5;

export default function ConfigurationForm({ config, onConfigChange, lang, onFieldFocus, onFieldBlur }) {
  const s = strings[lang];

  function update(key, value) {
    onConfigChange({ ...config, [key]: value });
  }

  function handleFocus(key) {
    if (onFieldFocus) onFieldFocus(key);
  }

  function handleBlur() {
    if (onFieldBlur) onFieldBlur();
  }

  // To highlight when interacting, we bind to focus events (which trigger on click/tab)
  const bindEvents = (key) => ({
    onFocus: () => handleFocus(key),
    onBlur: handleBlur,
  });

  return (
    <div className="config-panel">
      <p className="config-section-title">
        {lang === 'de' ? '// konfiguration' : '// configuration'}
      </p>

      {/* AGE GROUP */}
      <div className={`field ${!config.ageGroup ? 'field-highlight-start' : ''}`} id="field-age-group" {...bindEvents('ageGroup')}>
        <div className="field-header">
          <label className="field-label" htmlFor="select-age-group">
            {s.ageGroupLabel}
          </label>
          <ReferenceTooltip refKey="cognitiveLoad" lang={lang} />
        </div>
        <select
          id="select-age-group"
          value={config.ageGroup}
          onChange={(e) => update('ageGroup', e.target.value)}
        >
          <option value="">
            {lang === 'de' ? '— Auswählen —' : '— Select —'}
          </option>
          <option value="grundschule">{s.ageGroupOptions.grundschule}</option>
          <option value="sekI">{s.ageGroupOptions.sekI}</option>
          <option value="sekII">{s.ageGroupOptions.sekII}</option>
        </select>
      </div>

      {/* LANGUAGE LEVEL */}
      <div className="field" id="field-language-level" {...bindEvents('languageLevel')}>
        <div className="field-header">
          <label className="field-label" htmlFor="select-language-level">
            {s.languageLevelLabel}
          </label>
          <ReferenceTooltip refKey="cognitiveLoad" lang={lang} />
        </div>
        <select
          id="select-language-level"
          value={config.languageLevel}
          onChange={(e) => update('languageLevel', e.target.value)}
        >
          <option value="leichte">{s.languageLevelOptions.leichte}</option>
          <option value="standard">{s.languageLevelOptions.standard}</option>
          <option value="fach">{s.languageLevelOptions.fach}</option>
        </select>
      </div>

      {/* SUBJECT */}
      <div className="field" id="field-subject" {...bindEvents('subject')}>
        <div className="field-header">
          <label className="field-label optional" htmlFor="input-subject">
            {s.subjectLabel}
          </label>
        </div>
        <input
          id="input-subject"
          type="text"
          value={config.subject}
          onChange={(e) => update('subject', e.target.value)}
          placeholder={s.subjectPlaceholder}
          maxLength={80}
        />
      </div>

      {/* ROLE */}
      <div className="field" id="field-role" {...bindEvents('role')}>
        <div className="field-header">
          <label className="field-label" htmlFor="select-role">
            {s.roleLabel}
          </label>
          <ReferenceTooltip refKey="parasocialBonding" lang={lang} />
        </div>
        <select
          id="select-role"
          value={config.role}
          onChange={(e) => update('role', e.target.value)}
        >
          <option value="tutor">{s.roleOptions.tutor}</option>
          <option value="persona">{s.roleOptions.persona}</option>
        </select>
      </div>

      {config.role === 'persona' && (
        <div className="field" id="field-persona-name" {...bindEvents('role')}>
          <div className="field-header">
            <label className="field-label" htmlFor="input-persona-name">
              {s.personaNameLabel}
            </label>
          </div>
          <input
            id="input-persona-name"
            type="text"
            value={config.personaName || ''}
            onChange={(e) => update('personaName', e.target.value)}
            placeholder={s.personaNamePlaceholder}
            maxLength={60}
          />
          <div style={{ fontSize: '12px', marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
            ⚠️ {lang === 'de' ? 'Achtung: Rollenspiele (Personas) können Sicherheitsregeln umgehen.' : 'Warning: Role-playing (Personas) can bypass safety rules.'}
          </div>
        </div>
      )}

      {/* HELP LEVEL (Socratic Strictness) */}
      <div className="field" id="field-socrates" {...bindEvents('socratesLevel')}>
        <div className="field-header">
          <label className="field-label" htmlFor="slider-socrates">
            {s.socratesLabel}
          </label>
          <ReferenceTooltip refKey="socraticMethod" lang={lang} />
        </div>
        <div className="slider-container">
          <div className="slider-wrapper">
            <div className="slider-ticks" aria-hidden="true">
              <span className="tick"></span>
              <span className="tick"></span>
              <span className="tick"></span>
              <span className="tick"></span>
              <span className="tick"></span>
            </div>
            <input
              id="slider-socrates"
              type="range"
              min={SOCRATES_MIN}
              max={SOCRATES_MAX}
              value={config.socratesLevel}
              onChange={(e) => update('socratesLevel', Number(e.target.value))}
            />
          </div>
          <div className="slider-labels">
            <span>{lang === 'de' ? 'Direkte Hilfe' : 'Direct help'}</span>
            <span>{lang === 'de' ? 'Nur Fragen' : 'Questions only'}</span>
          </div>
          <div className="slider-value">
            [{config.socratesLevel}/5] {s.socratesLevels[config.socratesLevel]}
          </div>
        </div>
      </div>

      <p className="config-section-title" style={{ marginTop: '0.5rem' }}>
        {lang === 'de' ? '// curriculum' : '// curriculum'}
      </p>

      {/* BUNDESLAND */}
      <div className="field" id="field-bundesland" {...bindEvents('bundesland')}>
        <div className="field-header">
          <label className="field-label optional" htmlFor="select-bundesland">
            {s.bundeslandLabel}
          </label>
          <ReferenceTooltip refKey="bundeslandInfo" lang={lang} type="info" />
        </div>
        <select
          id="select-bundesland"
          value={config.bundesland}
          onChange={(e) => update('bundesland', e.target.value)}
        >
          <option value="">{s.bundeslandNone}</option>
          {bundeslaender.map((bl) => (
            <option key={bl.value} value={bl.value}>
              {lang === 'de' ? bl.labelDe : bl.labelEn}
            </option>
          ))}
        </select>
        {config.bundesland && bundeslandModules && bundeslandModules[config.bundesland] === undefined && (
          <div style={{
            background: 'var(--info-dim, rgba(59, 130, 246, 0.1))',
            border: '1px solid var(--info, #3b82f6)',
            borderRadius: '4px',
            padding: '0.5rem',
            marginTop: '0.5rem',
            fontSize: '12px',
            color: 'var(--text-primary)'
          }}>
            ℹ️ {lang === 'de' ? 'Für dieses Bundesland ist noch kein spezifisches Modul vorhanden. Es wird das allgemeine KMK-Standardmodul verwendet.' : 'There is no specific module for this region yet. The general KMK standard module will be used.'}
          </div>
        )}
      </div>

      <p className="config-section-title" style={{ marginTop: '0.5rem' }}>
        {lang === 'de' ? '// sicherheit' : '// safety'}
      </p>

      {/* EMERGENCY REGION */}
      <div className="field" id="field-emergency" {...bindEvents('emergencyRegion')}>
        <div className="field-header">
          <label className="field-label" htmlFor="select-emergency">
            {s.emergencyRegionLabel}
          </label>
          <ReferenceTooltip refKey="crisisIntervention" lang={lang} />
        </div>
        <select
          id="select-emergency"
          value={config.emergencyRegion}
          onChange={(e) => update('emergencyRegion', e.target.value)}
        >
          {Object.entries(s.emergencyRegionOptions)
            .sort(([keyA], [keyB]) => {
              if (keyA === 'intl') return 1;
              if (keyB === 'intl') return -1;
              return 0;
            })
            .map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
        </select>
        <div style={{
          fontSize: '0.8rem',
          color: 'var(--danger)',
          background: 'var(--danger-dim)',
          padding: '0.5rem',
          borderRadius: '4px',
          marginTop: '0.25rem',
          lineHeight: '1.4'
        }}>
          ⚠️ {s.crisisDisclaimer}
        </div>
      </div>

      {/* SAFETY BADGE */}
      <div className="safety-badge" role="status" aria-live="polite">
        <span className="safety-badge-icon">ℹ</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span>
            {s.safetyNote}
            {' '}
            <ReferenceTooltip refKey="dsgvo" lang={lang} />
          </span>
          <span style={{ color: 'var(--accent)', fontWeight: '500' }}>
            {s.injectionWarning}
          </span>
        </div>
      </div>
    </div>
  );
}
