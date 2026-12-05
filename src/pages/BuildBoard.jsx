import { useSettings } from '../context/SettingsContext.jsx'
import Skills from '../components/Skills.jsx'
import Prototypes, { ProjectLink } from '../components/Prototypes.jsx'
import { img } from '../img.js'

const skills = ['Figma', 'UI-design', 'Användbarhet', 'Logotypdesign', 'Designtänkande', 'Användarvänlig', 'Wireframing', 'Grupparbete', 'Dokumentation', 'Visuell design']

export default function BuildBoard() {
  const { t } = useSettings()

  const prototypes = [
    {
      title: 'BuildBoard',
      children: (
        <div className="media-wrap">
          <p>En luftig och modern design där ljusa ytor kombineras med tydlig typografi och mjuka former för att skapa en inbjudande, professionell och lättnavigerad upplevelse.</p>
          <ProjectLink href="https://www.figma.com/proto/cFL0eoW7QybS4o2u7VCdPo/My-Brindesj%C3%B6---VG-uppgift--Copy-?node-id=28-11209&t=s0hpPlc9p4N1rRH8-1">
            {t('Se prototypen här', 'See the prototype here')}
          </ProjectLink>
          {[1, 2, 3].map((n) => (
            <img key={n} className="project-img hidden" src={img(`BuildBoard/photo${n}.png`)} alt="" />
          ))}
        </div>
      ),
    },
  ]

  return (
    <main>
      <section className="intro-card">
        <div className="media-column">
          <h1>Build Board</h1>
          <p>
            {t(
              'Buildboard är ett interaktivt och responsivt webbverktyg som är designat för att stärka samarbete och självledarskap inom team. Syftet är att göra teamutveckling mer tillgänglig, engagerande och kontinuerlig – både digitalt och fysiskt.',
              'Buildboard is an interactive and responsive web tool designed to strengthen collaboration and self-leadership within teams. The purpose is to make team development more accessible, engaging and continuous – both digitally and physically.'
            )}
          </p>
        </div>
      </section>

      <section className="project-container-row">
        <article className="project-card">
          <div className="project-header">
            <h2>{t('Skiss och planering', 'Sketch and Planning')}</h2>
            <p>
              {t(
                'Arbetet inleddes med användartester och low-fidelity-skisser för att utforska idéer och förstå användarnas behov. Därefter togs mid-fidelity-skisser fram, som testades och itererades baserat på feedback. Processen avslutades med en hi-fi-prototyp i Figma.',
                'The work began with user tests and low-fidelity sketches to explore ideas and understand user needs. Then, mid-fidelity sketches were developed, tested, and iterated based on feedback. The process concluded with a hi-fi prototype in Figma.'
              )}
            </p>
            <p>
              {t(
                'Planeringen började med wireframes i Figma för att skapa en tydlig överblick över appens struktur, layout och funktionalitet. Fokus låg på att skapa en enkel och intuitiv navigering för att underlätta användarens resa genom appen.',
                "Planning began with wireframes in Figma to create a clear overview of the app's structure, layout, and functionality. The focus was on creating simple and intuitive navigation to facilitate the user's journey through the app."
              )}
            </p>
          </div>
          <img className="project-img" src={img('BuildBoard/sketch.png')} alt={t('Skiss', 'Sketch')} />
        </article>

        <article className="project-card">
          <div className="project-header">
            <h2>Design</h2>
            <p>
              {t(
                'Ett färg- och typografi-moodboard för att hitta rätt känsla för appen. Mjuka, stilrena färger och lättlästa typsnitt för att skapa en inbjudande och harmonisk känsla.',
                'A color and typography mood board to find the right feel for the app. Soft, clean colors and readable fonts to create an inviting and harmonious feel.'
              )}
            </p>
          </div>
          <img className="project-img" src={img('BuildBoard/color.png')} alt={t('Färger', 'Colors')} />
        </article>
      </section>

      <Prototypes items={prototypes} />
      <Skills items={skills} />
    </main>
  )
}
