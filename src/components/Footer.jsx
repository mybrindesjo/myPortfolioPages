import { useSettings } from '../context/SettingsContext.jsx'

export default function Footer() {
  const { t } = useSettings()
  return (
    <footer>
      <p>© 2025 My Brindesjö. {t('Alla rättigheter förbehållna.', 'All rights reserved.')}</p>
    </footer>
  )
}
