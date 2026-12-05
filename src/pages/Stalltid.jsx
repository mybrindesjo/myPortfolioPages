import { useSettings } from '../context/SettingsContext.jsx'
import Skills from '../components/Skills.jsx'
import Prototypes, { ProjectLink } from '../components/Prototypes.jsx'
import { img } from '../img.js'

const figma = 'https://www.figma.com/proto/1mlhuHdmKI0ZTOGpLe5vM3/Stalltid-app-v.1.1-(Copy)'
const finalFigma = 'https://www.figma.com/proto/8mIqncMmlUloP5YrlgQa56/Projekt%3A-Stalltid'

const skills = ['Figma', 'UI-design', 'Användbarhet', 'Logotypdesign', 'Designtänkande', 'Användarvänlig', 'Wireframing', 'Grupparbete', 'Dokumentation', 'Visuell design']

// Bilder photo1.png ... photoN.png för en viss prototyp
const photos = (from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) => (
    <img key={i} className="project-img hidden" src={img(`Stalltid/photo${from + i}.png`)} alt="" />
  ))

export default function Stalltid() {
  const { t } = useSettings()
  const seePrototype = t('Se prototypen här', 'See the prototype here')

  const prototypes = [
    {
      title: t('Vit/Blå', 'White/Blue'),
      children: (
        <div className="media-wrap">
          <p>En ren och modern design där vitt och blått ger ett intryck av stabilitet, harmoni och enkelhet. Den blå färgen förstärker känslan av trygghet, medan den vita bakgrunden ger tydlighet och professionalitet.</p>
          <ProjectLink href={`${figma}?page-id=18%3A2&node-id=18-272&p=f&viewport=-125%2C323%2C0.1&t=4hB8mE7c9jlzo7tB-1&scaling=scale-down&content-scaling=fixed`}>{seePrototype}</ProjectLink>
          {photos(1, 4)}
        </div>
      ),
    },
    {
      title: t('Grön/Gul/Beige', 'Green/Yellow/Beige'),
      children: (
        <div className="media-wrap">
          <p>Detta färgtema skapades för att återspegla energi och jordnära lugn. Kombinationen av dessa färger framhäver kopplingen till naturen och förmedlar en varm och välkomnande känsla.</p>
          <ProjectLink href={`${figma}?page-id=150%3A674&node-id=150-1273&p=f&viewport=57%2C433%2C0.11&t=cKarFlHvktzSlXmk-1&scaling=scale-down&content-scaling=fixed`}>{seePrototype}</ProjectLink>
          {photos(5, 8)}
        </div>
      ),
    },
    {
      title: t('Grön/Gul', 'Green/Yellow'),
      children: (
        <div className="media-wrap">
          <p>Med fokus på naturliga toner av grönt och gult ville vi spegla lugnet och harmonin som förknippas med hästupplevelser. Designen är lekfull och lättnavigerad, vilket gör det enkelt för användare att boka sin upplevelse.</p>
          <ProjectLink href={`${figma}?page-id=126%3A674&node-id=110-795&p=f&viewport=209%2C395%2C0.05&t=g46MHDKNV7TOknhH-1&scaling=scale-down&content-scaling=fixed`}>{seePrototype}</ProjectLink>
          {photos(9, 12)}
        </div>
      ),
    },
    {
      title: t('Slutgiltig design', 'Final design'),
      children: (
        <>
          <ProjectLink href={`${finalFigma}?page-id=0%3A1&node-id=1-664&p=f&viewport=170%2C188%2C0.07&t=rppXdEwoDp5jpRkq-1&scaling=scale-down&content-scaling=fixed`}>Prototyp desktop</ProjectLink>{' '}
          <ProjectLink href={`${finalFigma}?page-id=1%3A1285&node-id=1-1877&p=f&viewport=393%2C327%2C0.06&t=McdOXKUVNnSI5I1t-1&scaling=scale-down&content-scaling=fixed`}>Prototyp mobile</ProjectLink>
          {photos(13, 18)}
        </>
      ),
    },
  ]

  return (
    <main>
      <section className="intro-card">
        <div className="media-column">
          <h1>Stalltid</h1>
          <p>
            {t(
              'En fiktiv app för bokning av hästupplevelser. Vem har inte velat fly vardagen och uppleva mysig turridning med våra fyrbenta vänner? Perfekt möjlighet att varva ner, tanka energi och återhämtning.',
              "A fictional app for booking horse experiences. Who hasn't wanted to escape everyday life and enjoy a cozy horseback ride with our four-legged friends? A perfect opportunity to unwind, recharge, and recover."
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
                'Planeringen började med skisser i Figma för att få en överblick över hur appen skulle se ut. Därefter skapades wireframes för att planera layout och funktionalitet. En enkel och tydlig navigering för att underlätta för användaren.',
                'Planning started with sketches in Figma to get an overview of how the app would look. Then wireframes were created to plan layout and functionality. Simple and clear navigation to make it easier for the user.'
              )}
            </p>
          </div>
          <img className="project-img" src={img('Stalltid/sketchmobile.png')} alt="Skiss mobil" />
          <img className="project-img" src={img('Stalltid/sketchdesktop.png')} alt="Skiss desktop" />
        </article>

        <article className="project-card">
          <div className="project-header">
            <h2>Design</h2>
            <p>
              {t(
                'Ett färg- och typografi-moodboard för att hitta rätt känsla för appen. Mjuka, naturnära färger och lättlästa typsnitt för att skapa en inbjudande och harmonisk känsla.',
                'A color and typography mood board to find the right feel for the app. Soft, nature-inspired colors and legible fonts to create an inviting and harmonious feel.'
              )}
            </p>
          </div>
          <img className="project-img" src={img('Stalltid/color.png')} alt="Färger" />
          <img className="project-img" src={img('Stalltid/typescript.png')} alt="Typografi" />
        </article>
      </section>

      <Prototypes items={prototypes} />
      <Skills items={skills} />
    </main>
  )
}
