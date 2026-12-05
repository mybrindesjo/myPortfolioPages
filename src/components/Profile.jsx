import { useSettings } from '../context/SettingsContext.jsx'
import SocialLinks from './SocialLinks.jsx'
import { img } from '../img.js'

// Profilkortet som visas överst på startsidan
export default function Profile() {
  const { t } = useSettings()

  const descriptions = [
    t('💡 ⎸ UX-designer', '💡 ⎸ UX Designer'),
    t('🎨 ⎸ UI-designer', '🎨 ⎸ UI Designer'),
    t('👩🏼‍💻 ⎸ Frontendutvecklare', '👩🏼‍💻 ⎸ Frontend Developer'),
    t('🛠️ ⎸ Figma och VS Code', '🛠️ ⎸ Figma and VS Code'),
    '🎓 ⎸ Chas Academy',
    t('📍 ⎸ Sverige', '📍 ⎸ Sweden'),
  ]

  return (
    <section className="container">
      <div className="profile-picture">
        <img src={img('Me/profilePicture.png')} alt="Profile Picture" width="150" height="150" />
      </div>

      <div className="column">
        <div className="about-intro">
          <h1 className="name">My Brindesjö</h1>
          <h3 className="username">@mybrindesjo</h3>
          {descriptions.map((text) => (
            <p className="description" key={text}>{text}</p>
          ))}
        </div>
        <SocialLinks />
      </div>
    </section>
  )
}
