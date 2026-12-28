import Head from "next/head"
import Link from "next/link"
import Footer from "../components/sections/Footer"
import { contact, provider } from "../data/content"
import styles from "../styles/Home.module.scss"

declare global {
  interface Window {
    Cookiebot?: { renew: () => void }
  }
}

export default function PrivacyPage() {
  return (
    <>
      <Head>
        <title>Ochrana osobních údajů a cookies | vilaPavlov</title>
        <meta
          name="description"
          content="Jak Vila Pavlov zpracovává osobní údaje a používá cookies."
        />
        <link rel="canonical" href="https://www.vilapavlov.cz/ochrana-osobnich-udaju" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
      </Head>
      <main className={styles.page}>
        <Link href="/">← Zpět na úvodní stránku</Link>
        <h1>Ochrana osobních údajů a cookies</h1>

        <h2>Správce údajů</h2>
        <p>
          {provider.name}, IČO {provider.ico}, sídlo {provider.seat}. Kontakt:{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>,{" "}
          <a href={contact.phones[0].href}>{contact.phones[0].label}</a>.
        </p>

        <h2>Jaké údaje zpracováváme a proč</h2>
        <ul>
          <li>
            <strong>Dotaz nebo poptávka</strong> (jméno, e-mail, předmět, text
            zprávy): k vyřízení dotazu a jednání o ubytování. Právním základem je
            provedení opatření před uzavřením smlouvy a plnění smlouvy, u
            ostatních dotazů náš oprávněný zájem na ně odpovědět.
          </li>
          <li>
            <strong>Ubytování hostů</strong> (identifikační a pobytové údaje): k
            plnění smlouvy a zákonných povinností, zejména vedení evidenční knihy
            pro místní poplatek z pobytu, hlášení ubytovaných cizinců a vedení
            účetních a daňových dokladů.
          </li>
          <li>
            <strong>Ochrana formuláře před spamem</strong> (IP adresa): náš
            oprávněný zájem na bezpečnosti webu.
          </li>
          <li>
            <strong>Měření návštěvnosti a marketing</strong> (cookies a údaje o
            zařízení): na základě vašeho souhlasu.
          </li>
        </ul>
        <p>
          Údaje z formuláře poskytujete dobrovolně, bez nich vám ale nemůžeme
          odpovědět. Automatizované rozhodování ani profilování s právními účinky
          neprovádíme.
        </p>

        <h2>Jak dlouho údaje uchováváme</h2>
        <ul>
          <li>Dotazy, na které nenavazuje pobyt: nejdéle 1 rok od poslední komunikace.</li>
          <li>Evidenční kniha a domovní kniha cizinců: 6 let od posledního zápisu.</li>
          <li>Účetní a daňové doklady: po dobu stanovenou právními předpisy.</li>
          <li>IP adresa pro ochranu před spamem: krátkodobě, v paměti serveru.</li>
          <li>Cookies: podle dob uvedených v nastavení cookies.</li>
        </ul>

        <h2>Komu údaje předáváme</h2>
        <ul>
          <li>Resend – odesílání zpráv z kontaktního formuláře.</li>
          <li>Poskytovatelé hostingu webu a e-mailové schránky.</li>
          <li>Google – měření návštěvnosti a reklama (Google Tag Manager, Analytics, Ads).</li>
          <li>Usercentrics (Cookiebot) – správa souhlasu s cookies.</li>
          <li>Orgány veřejné moci, pokud to ukládá zákon.</li>
        </ul>
        <p>
          Někteří z nich mohou údaje zpracovávat mimo Evropskou unii, zejména v
          USA. Předání se pak opírá o rozhodnutí o odpovídající ochraně (EU–US
          Data Privacy Framework) nebo o standardní smluvní doložky.
        </p>

        <h2>Vaše práva</h2>
        <p>
          Máte právo na přístup k údajům, jejich opravu, výmaz, omezení
          zpracování a přenositelnost a právo vznést námitku proti zpracování z
          oprávněného zájmu. Udělený souhlas můžete kdykoli odvolat. Stačí nám
          napsat na {contact.email}. Stížnost můžete podat u{" "}
          <a href="https://uoou.gov.cz" target="_blank" rel="noopener noreferrer">
            Úřadu pro ochranu osobních údajů
          </a>
          .
        </p>

        <h2>Cookies</h2>
        <p>
          Nezbytné cookies zajišťují fungování webu. Preferenční, statistické a
          marketingové cookies používáme jen s vaším souhlasem, který můžete
          kdykoli změnit nebo odvolat.
        </p>
        <button type="button" onClick={() => window.Cookiebot?.renew()}>
          Nastavení cookies
        </button>
      </main>
      <Footer />
    </>
  )
}
