import LegalLayout from "../components/LegalLayout"
import { useI18n } from "../lib/i18n"

const labels = {
  cs: "Nastavení cookies",
  en: "Cookie settings",
  de: "Cookie-Einstellungen",
  pl: "Ustawienia cookie",
}

export default function PrivacyPage() {
  const { locale } = useI18n()
  return (
    <LegalLayout page="privacy" path="/ochrana-osobnich-udaju">
      <button type="button" onClick={() => window.Cookiebot?.renew()}>
        {labels[locale]}
      </button>
    </LegalLayout>
  )
}
