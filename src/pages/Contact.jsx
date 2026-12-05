import { useSettings } from '../context/SettingsContext.jsx'
import SocialLinks from '../components/SocialLinks.jsx'

export default function Contact() {
  const { t } = useSettings()
  return (
    <main className="row-layout">
      <div className="intro-contact">
        <section className="intro hidden">
          <h1>{t('Kontakta mig', 'Contact Me')}</h1>
          <p>
            {t(
              'Jag är alltid öppen för nya möjligheter och samarbeten. Om du har några frågor eller vill diskutera ett projekt, tveka inte att höra av dig!',
              'I am always open to new opportunities and collaborations. If you have any questions or want to discuss a project, feel free to reach out!'
            )}
          </p>
          <SocialLinks />
        </section>
      </div>

      {/* Netlify Forms: name + hidden "form-name" krävs när formuläret renderas av React */}
      <form className="contact-form hidden" method="POST" name="contact" data-netlify="true">
        <input type="hidden" name="form-name" value="contact" />

        <label htmlFor="name">{t('Namn:', 'Name:')}</label>
        <input id="name" name="name" type="text" required placeholder={t('Ditt namn', 'Your name')} />

        <label htmlFor="email">{t('E-post:', 'Email:')}</label>
        <input id="email" name="email" type="email" required placeholder={t('Din e-postadress', 'Your email address')} />

        <label htmlFor="message">{t('Meddelande:', 'Message:')}</label>
        <textarea id="message" name="message" rows="10" required placeholder={t('Ditt meddelande', 'Your message')} />

        <button type="submit">{t('Skicka', 'Send')}</button>
      </form>
    </main>
  )
}
