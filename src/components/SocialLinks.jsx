import { img } from '../img.js'

const socials = [
  { href: 'mailto:my.brindesjo@gmail.com', icon: 'CompanyLogo/gmail.png', name: 'Gmail' },
  { href: 'https://github.com/mybrindesjo?tab=repositories', icon: 'CompanyLogo/github.png', name: 'GitHub' },
  { href: 'https://www.linkedin.com/in/mybrindesjo/', icon: 'CompanyLogo/linkedin.png', name: 'LinkedIn' },
]

export default function SocialLinks() {
  return (
    <div className="social-links">
      {socials.map((s) => (
        <a
          key={s.name}
          className="social-container"
          href={s.href}
          target={s.href.startsWith('http') ? '_blank' : undefined}
          rel="noreferrer"
        >
          <img src={img(s.icon)} alt={s.name} className="social-img" width="50" height="50" />
          <p>{s.name}</p>
        </a>
      ))}
    </div>
  )
}
