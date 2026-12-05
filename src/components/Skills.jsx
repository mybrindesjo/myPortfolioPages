import { useSettings } from '../context/SettingsContext.jsx'

// Kompetenslista där varje punkt glider in efter den förra
export default function Skills({ items, className = 'info-container' }) {
  const { t } = useSettings()
  return (
    <section className={className}>
      <h2>{t('Kompetenser', 'Skills')}</h2>
      <ul className="skills">
        {items.map((skill, index) => (
          <li key={skill} className="show" style={{ animationDelay: `${index * 0.5}s` }}>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}
