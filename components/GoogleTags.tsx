import { useEffect } from "react"

const GTM_ID = "GTM-KWFWTMK4"
const SCRIPT_ID = "gtm"

// Google Tag Manager se načte až po souhlasu se statistickými cookies.
// V kontejneru je jen Google Analytics; pokud přibude reklamní značka,
// je potřeba u ní v GTM vyžadovat marketingový souhlas.
export default function GoogleTags() {
  useEffect(() => {
    const sync = () => {
      const allowed = Boolean(window.Cookiebot?.consent?.statistics)
      const loaded = Boolean(document.getElementById(SCRIPT_ID))

      if (allowed && !loaded) {
        window.dataLayer = window.dataLayer || []
        window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" })
        const script = document.createElement("script")
        script.id = SCRIPT_ID
        script.async = true
        script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
        // o načtení rozhodujeme sami, Cookiebot ho nemá blokovat
        script.setAttribute("data-cookieconsent", "ignore")
        document.head.appendChild(script)
      } else if (!allowed && loaded) {
        // souhlas byl odvolán – už běžící značky zastaví jen nové načtení
        window.location.reload()
      }
    }

    const events = ["CookiebotOnConsentReady", "CookiebotOnAccept", "CookiebotOnDecline"]
    events.forEach((e) => window.addEventListener(e, sync))
    sync() // souhlas mohl být načtený dřív než React
    return () => events.forEach((e) => window.removeEventListener(e, sync))
  }, [])

  return null
}
