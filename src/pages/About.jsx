import { useSettings } from '../context/SettingsContext.jsx'
import Skills from '../components/Skills.jsx'
import { img } from '../img.js'

const education = [
  { logo: 'CompanyLogo/axesslab.png', name: 'Axess Lab', role: 'Inkluderande design och digital tillgänglighet', date: 'okt. 2024' },
  {
    logo: 'CompanyLogo/chasacademy.jpeg',
    name: 'Chas Academy',
    role: 'UX/UI-designer och frontendutveckling',
    date: 'sep. 2024 - jun. 2026',
    courses: [
      '01. IT Tech and Operations',
      '02. UI-design och grafisk formgivning',
      '03. Grundläggande frontendprogrammering',
      '04. React',
      '05. UX/UI, interaktionsdesign med agilt arbetssätt',
      '06. Fördjupad interaktionsdesign',
      '07. LIA',
      '08. Examensarbete',
    ],
  },
  { logo: 'CompanyLogo/sodra.png', name: 'Södra Stockholms folkhögskola', role: 'Gymnasieutbildning', date: 'sep. 2023 - jun. 2024' },
  { logo: 'CompanyLogo/bollerup.png', name: 'Bollerups naturbruksgymnasium', role: 'Samhällskunskap med inriktning häst', date: 'okt. 2021 - apr. 2023' },
]

const work = [
  { logo: 'CompanyLogo/jordbruksverket.png', name: 'Jordbruksverket', role: 'Praktik/Examensarbete - UX/UI-designer och frontendutvecklare', date: 'nov. 2025 – jun. 2026' },
  { logo: 'CompanyLogo/skansen.jpeg', name: 'Skansen', role: 'Lokalvårdare', date: 'nov. 2023 – sep. 2025' },
  { logo: 'CompanyLogo/strangnaskommun.png', name: 'Strängnäs kommun', role: 'Vårdbiträde', date: 'apr. 2024 - aug. 2024' },
  { logo: 'CompanyLogo/bollerup.png', name: 'Bollerups naturbruksgymnasium', role: 'Hästskötare', date: 'apr. 2022 - apr. 2023' },
]

const experiences = [
  {
    title: 'Sportkörning på elitnivå',
    text: 'Under 2023 hade jag förmånen att vara lärling i sportkörningslandslaget. I rollen som hästskötare och groom deltog jag i internationella tävlingar och världsmästerskap. Denna tid lärde mig att arbeta under press, vara flexibel och samarbeta i högpresterande team.',
  },
  {
    title: 'Erfarenhet inom hästnäringen',
    text: 'Jag har praktiserat och arbetat i flera stall, alltid med goda resultat och höga krav på kvalitet. Dessa erfarenheter har stärkt min organisationsförmåga.',
  },
  {
    title: 'Ledarskap och engagemang',
    text: 'Mitt ledarskap har utvecklats genom min roll som hjälpledare för en scoutgrupp, där jag också genomgått flera ledarskapsutbildningar. Jag har dessutom varit engagerad i ridklubbens ungdomssektion, där jag fick ytterligare träning i att leda och inspirera andra.',
  },
]

const skills = [
  'Figma', 'HTML & CSS', 'Tillgänglighet', 'JavaScript', 'React', 'React Native', 'UX Research',
  'Wireframing', 'Prototyping', 'Usability Testing', 'Responsive Design', 'Design Systems', 'VS Code',
  'GitHub', 'GitHub pages', 'Användartester', 'Visuell design',
  'Web Content Accessibility Guidelines (WCAG)', 'Logotypdesign', 'Projektplanering', 'Typografi',
  'Färgteori', 'Dokumentation', 'Designtänkande', 'Designmönster', 'Analytisk förmåga', 'Grupparbete',
  'Användarorienterad design', 'Slack', 'Netlify', 'Agilt arbetssätt', 'Användbarhet',
  'Användarupplevelse', 'UX-design', 'UI-design', 'Interaktionsdesign', 'Programmering',
  'Frontend-utveckling', 'Kravställning', 'Svenska', 'Engelska', 'Hästskötare', 'Hästar', 'B-körkort',
  'Jordbrukstraktor', 'Svetsning', 'Röjsåg', 'Terränghjuling', 'Scoutledare',
]

function InfoCard({ item }) {
  return (
    <article className="info-card hidden">
      <img src={img(item.logo)} alt={item.name} />
      <div className="info-text">
        <h3>{item.name}</h3>
        <p>{item.role}</p>
        <p>{item.date}</p>
        {item.courses && (
          <>
            <h4>Kurser:</h4>
            <ul>
              {item.courses.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </>
        )}
      </div>
    </article>
  )
}

export default function About() {
  const { t } = useSettings()

  return (
    <main>
      <section className="intro-card hidden">
        <img className="me-picture" src={img('Me/my.jpeg')} alt="My Brindesjö" width="600" height="400" />
        <div className="media-column">
          <h1>{t('Vem är jag?', 'Who am I?')}</h1>
          <h2 className="green">
            {t(
              'Frontendutvecklare och UX/UI-designer, bred erfarenhet och starkt driv!',
              'Frontend Developer and UX/UI Designer, broad experience and strong drive!'
            )}
          </h2>
          <p>
            {t(
              'Jag har arbetat med en rad olika projekt, från skolprojekt till företagsprojekt, för att skapa användarvänliga och estetiskt tilltalande webbapplikationer.',
              'I have worked on a variety of projects, from school projects to corporate projects, to create user-friendly and aesthetically pleasing web applications.'
            )}
          </p>
          <p>
            {t(
              'Med bakgrund inom sportkörning på elitnivå har jag lärt mig att arbeta under press, vara flexibel och samarbeta effektivt i högpresterande team. Jag har också gedigen erfarenhet inom hästnäringen, vilket har stärkt min organisationsförmåga.',
              'With a background in competitive driving at an elite level, I have learned to work under pressure, be flexible, and collaborate effectively in high-performing teams. I also have extensive experience in the equestrian industry, which has strengthened my organizational skills.'
            )}
          </p>
          <p>
            {t(
              'Utöver mitt arbete som utvecklare är jag engagerad i att ständigt förbättra mina färdigheter och hålla mig uppdaterad med de senaste trenderna inom teknik och design. På fritiden tycker jag om att rida, läsa och utforska nya teknologier.',
              'In addition to my work as a developer, I am committed to continuously improving my skills and staying updated with the latest trends in technology and design. In my free time, I enjoy horseback riding, reading, and exploring new technologies.'
            )}
          </p>
        </div>
      </section>

      <div className="media-row hidden">
        <section className="info-container hidden">
          <h2>{t('Utbildning', 'Education')}</h2>
          {education.map((item) => <InfoCard item={item} key={item.name + item.date} />)}
        </section>

        <section className="info-container hidden">
          <h2>{t('Arbetslivserfarenhet', 'Work Experience')}</h2>
          {work.map((item) => <InfoCard item={item} key={item.name + item.date} />)}
        </section>
      </div>

      <section className="info-container hidden">
        <h2>{t('Erfarenheter', 'Experiences')}</h2>
        <div className="media-row hidden">
          {experiences.map((exp) => (
            <article className="experience-card hidden" key={exp.title}>
              <h3>{exp.title}</h3>
              <div className="description">
                <p>{exp.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Skills items={skills} className="info-container hidden" />
    </main>
  )
}
