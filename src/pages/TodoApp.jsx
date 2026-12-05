import { useSettings } from '../context/SettingsContext.jsx'
import Skills from '../components/Skills.jsx'
import Prototypes, { ProjectLink } from '../components/Prototypes.jsx'
import { img } from '../img.js'

const skills = [
  'Användbarhet', 'Användarvänlig', 'React', 'HTML', 'CSS', 'JavaScript', 'Responsiv design',
  'Designsystem', 'Interaktionsdesign', 'Gränssnittsdesign', 'Designmönster', 'Projektplanering',
  'Användarorienterad design', 'Web Content Accessibility Guidelines (WCAG)', 'Prototyping', 'GitHub', 'Netlify',
]

export default function TodoApp() {
  const { t } = useSettings()

  const prototypes = [
    {
      title: 'ToDo App',
      children: (
        <>
          <ProjectLink href="https://mytodapp.netlify.app">{t('Se sidan här', 'See the page here')}</ProjectLink>
          <div className="media-wrap">
            {[1, 2, 3, 4].map((n) => (
              <img key={n} className="project-img hidden" src={img(`TodoApp/photo${n}.jpeg`)} alt={`Prototyp ${n}`} />
            ))}
          </div>
        </>
      ),
    },
  ]

  return (
    <main>
      <section className="intro-card hidden">
        <div className="media-column">
          <h1>Todo App</h1>
          <p>
            {t(
              'En stilren och användarvänlig todo-app med React, med fokus på enkelhet och en engagerande upplevelse. Appen har ett mörkt tema med blå, gröna och röda accentfärger som skapar en tydlig och modern design.',
              'A sleek and user-friendly todo app built with React, focusing on simplicity and an engaging experience. The app features a dark theme with blue, green, and red accent colors, creating a clean and modern design.'
            )}
          </p>
        </div>
      </section>

      <article className="project-card-row hidden">
        <div className="project-header">
          <h2>Design</h2>
          <p className="project-text">
            {t(
              'Valet av färger bidrar till en harmonisk användarupplevelse. Blått symboliserar fokus och pålitlighet, grönt signalerar bekräftelse och positiv förstärkning, medan rött används för att tydligt indikera åtgärder som att radera uppgifter. Tack vare den responsiva designen fungerar appen lika bra på mobil som på dator.',
              'The choice of colors contributes to a harmonious user experience. Blue represents focus and reliability, green signals confirmation and positive reinforcement, while red is used to clearly indicate actions like deleting tasks. Thanks to the responsive design, the app works just as well on mobile as on desktop.'
            )}
          </p>
        </div>
        <img className="project-img hidden" src={img('TodoApp/color.png')} alt={t('Färger', 'Colors')} />
      </article>

      <Prototypes items={prototypes} />
      <Skills items={skills} />
    </main>
  )
}
