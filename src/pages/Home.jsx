import { Link } from 'react-router-dom'
import { useSettings } from '../context/SettingsContext.jsx'

// Profilkortet överst på startsidan ligger i components/Profile.jsx
// och visas i <header> av Layout.jsx.
export default function Home() {
  const { t } = useSettings()

  return (
    <main>
      <section className="intro">
        <h1 className="intro-title">{t('Välkommen', 'Welcome')}</h1>
        <p className="intro-description">
          {t(
            'Som frontendutvecklare och UX/UI-designer strävar jag efter att skapa användarvänliga och visuellt tilltalande lösningar. Klicka vidare nedan för att läsa mer om mig och utforska mina projekt!',
            'As a frontend developer and UX/UI designer, I strive to create user-friendly and visually appealing solutions. Click below to learn more about me and explore my projects!'
          )}
        </p>
        <ul className="link-row">
          <li><Link className="link-about" to="/about">{t('Om mig', 'About Me')}</Link></li>
          <li><Link className="link-project" to="/projects">{t('Projekt', 'Projects')}</Link></li>
          <li><Link className="link-contact" to="/contact">{t('Kontakta mig', 'Contact Me')}</Link></li>
        </ul>
      </section>
    </main>
  )
}
