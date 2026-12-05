import { useState } from 'react'
import { useSettings } from '../context/SettingsContext.jsx'

// Utfällbara prototyp-sektioner (+/-). Bara en kan vara öppen åt gången.
// Varje item: { title, children }
export default function Prototypes({ items }) {
  const { t } = useSettings()
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="project-card hidden">
      <div className="project-header">
        <h2>{t('Prototyp', 'Prototype')}</h2>
      </div>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        return (
          <div className="project hidden" key={item.title}>
            <div className="row">
              <h3>{item.title}</h3>
              <button
                className="toggle-btn"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                {isOpen ? '-' : '+'}
              </button>
            </div>
            <div className="project-details" style={{ display: isOpen ? 'block' : 'none' }}>
              {item.children}
            </div>
          </div>
        )
      })}
    </section>
  )
}

// Knapp med länk till prototypen/sidan
export function ProjectLink({ href, children }) {
  return (
    <a className="project-btn" href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}
