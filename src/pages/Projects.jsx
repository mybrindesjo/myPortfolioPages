import { Link } from 'react-router-dom'
import { useSettings } from '../context/SettingsContext.jsx'
import { img } from '../img.js'

const projects = [
  { path: '/projects/stalltid', logo: 'Stalltid/logo.png', name: 'Stalltid' },
  { path: '/projects/todoapp', logo: 'TodoApp/logo.png', name: 'Todo App' },
  { path: '/projects/firstportfolio', logo: 'FirstPortfolio/logo.png', name: 'First portfolio' },
  { path: '/projects/buildboard', logo: 'BuildBoard/logo.png', name: 'BuildBoard' },
]

export default function Projects() {
  const { t } = useSettings()
  return (
    <main>
      <section className="project-container">
        <h1>{t('Mina projekt', 'My Projects')}</h1>
        <div className="project-cards-wrapper">
          <article className="project-info">
            {projects.map((p) => (
              <Link to={p.path} key={p.path}>
                <img className="project-img" src={img(p.logo)} alt={p.name} width="300" height="200" />
              </Link>
            ))}
          </article>
        </div>
      </section>
    </main>
  )
}
