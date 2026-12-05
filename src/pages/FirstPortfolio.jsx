import { useSettings } from '../context/SettingsContext.jsx'
import Skills from '../components/Skills.jsx'
import Prototypes, { ProjectLink } from '../components/Prototypes.jsx'
import { img } from '../img.js'

const skills = [
  'Användbarhet', 'Användarvänlig', 'HTML', 'CSS', 'Responsiv design', 'Designsystem',
  'Interaktionsdesign', 'Gränssnittsdesign', 'Designmönster', 'Projektplanering',
  'Användarorienterad design', 'Web Content Accessibility Guidelines (WCAG)', 'Prototyping', 'GitHub',
]

export default function FirstPortfolio() {
  const { t } = useSettings()

  const prototypes = [
    {
      title: 'Portfolio',
      children: (
        <>
          <ProjectLink href="https://mybrindesjo.github.io/myFirstPortfolio/">{t('Se sidan här', 'See the page here')}</ProjectLink>
          <div className="media-wrap">
            {[1, 2, 3, 4].map((n) => (
              <img key={n} className="project-img hidden" src={img(`FirstPortfolio/photo${n}.png`)} alt={`Prototyp ${n}`} />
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
          <h1>First portfolio</h1>
          <p>
            {t(
              'En personlig portfolio med fokus på enkelhet, kreativitet och en liten touch av min passion för hästar. Portfolion är kodad i HTML och CSS och har färger i grönt, vitt och orange, vilket ger en fräsch och energifylld känsla med naturliga och harmoniska inslag. En strukturerad layout med enkel navigering gör det lätt att hitta mina projekt och erfarenheter.',
              'A personal portfolio focusing on simplicity, creativity, and a touch of my passion for horses. The portfolio is coded in HTML and CSS and features colors in green, white, and orange, giving a fresh and energetic feel with natural and harmonious elements. A structured layout with easy navigation makes it simple to find my projects and experiences.'
            )}
          </p>
        </div>
      </section>

      <article className="project-card-row hidden">
        <div className="project-header">
          <h2>Design</h2>
          <p className="project-text">
            {t(
              'Val av färger; kontrast, enkelhet och harmoni. Grönt symboliserar natur och balans. Vitt står för enkelhet och tydlighet. Orange tillför energi och värme. Bilderna speglar min spralliga personlighet och passion för hästar. Det ger portfolion en unik identitet, och med sin responsiva design passar portfolion lika bra på mobil som dator.',
              'Choice of colors; contrast, simplicity, and harmony. Green symbolizes nature and balance. White represents simplicity and clarity. Orange adds energy and warmth. The images reflect my bubbly personality and passion for horses. This gives the portfolio a unique identity, and with its responsive design, it works equally well on mobile and desktop.'
            )}
          </p>
        </div>
        <img className="project-img hidden" src={img('FirstPortfolio/color.png')} alt={t('Färger', 'Colors')} />
      </article>

      <Prototypes items={prototypes} />
      <Skills items={skills} />
    </main>
  )
}
