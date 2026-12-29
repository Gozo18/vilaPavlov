import Link from "next/link"
import { contact, provider, stay } from "../../data/content"
import type { LegalTexts } from "./types"

const mail = <a href={`mailto:${contact.email}`}>{contact.email}</a>
const phone = <a href={contact.phones[0].href}>{contact.phones[0].label}</a>
const note = <p><em>Dies ist eine Übersetzung. Maßgeblich ist die tschechische Fassung.</em></p>

const de: LegalTexts = {
  terms: {
    title: "Beherbergungsbedingungen",
    description: "Buchung, Zahlung, Stornierung und Hausordnung der Vila Pavlov.",
    body: (
      <>
        <h1>Beherbergungsbedingungen</h1>
        {note}
        <h2>Anbieter</h2>
        <p>{provider.name}, Unternehmens-ID {provider.ico}, Sitz {provider.seat}. Die Unterkunft befindet sich in der Vila Pavlov, Zahradní 287, Pavlov. Kontakt: {mail}, {phone}.</p>
        <h2>Buchung</h2>
        <p>Eine Anfrage über das Formular, per E-Mail oder Telefon ist unverbindlich. Der Beherbergungsvertrag kommt zustande, wenn wir Ihre Buchung bestätigen und Sie die bestätigten Bedingungen annehmen. Die Bestätigung enthält Termin, Apartment, Personenzahl und Gesamtpreis.</p>
        <h2>Preis</h2>
        <p>Die Preise gelten pro Apartment und Nacht inklusive Ortstaxe. Kinder ohne eigenes Bett übernachten kostenlos.</p>
        <h2>Stornierung</h2>
        <p>Stornieren Sie per E-Mail an {contact.email}. Wenn wir den Aufenthalt absagen und keinen Ersatz anbieten, den Sie annehmen, erstatten wir alle geleisteten Zahlungen.</p>
        <p>Bei einem Beherbergungsvertrag für einen bestimmten Termin besteht kein 14-tägiges Widerrufsrecht für Fernabsatzverträge (§ 1837 des tschechischen Bürgerlichen Gesetzbuchs).</p>
        <h2>An- und Abreise</h2>
        <ul>
          <li>Anreise: von {stay.checkInFrom} bis {stay.checkInTo}</li>
          <li>Abreise: bis {stay.checkOut}</li>
        </ul>
        <p>Bei der Anreise nennen Sie uns die gesetzlich zu erfassenden Angaben. Ausländische Gäste legen ein Reisedokument vor.</p>
        <h2>Hausordnung</h2>
        <ul>
          <li>Nachtruhe: {stay.quietFrom}–{stay.quietTo}</li>
          <li>Rauchen: im gesamten Haus verboten</li>
          <li>Haustiere: nicht erlaubt</li>
          <li>Bitte melden Sie Schäden sofort. Der Gast haftet dafür.</li>
          <li>Verletzt ein Gast trotz Abmahnung seine Pflichten grob, können wir den Aufenthalt fristlos beenden.</li>
        </ul>
        <h2>Reklamationen und Streitigkeiten</h2>
        <p>Melden Sie Mängel möglichst noch während des Aufenthalts. Reklamationen senden Sie an {contact.email}; wir bearbeiten sie innerhalb von 30 Tagen. Verbraucher können sich an die Tschechische Handelsinspektion als Schlichtungsstelle wenden (<a href="https://adr.coi.gov.cz" target="_blank" rel="noopener noreferrer">adr.coi.gov.cz</a>).</p>
        <h2>Personenbezogene Daten</h2>
        <p>Näheres auf der Seite <Link href="/ochrana-osobnich-udaju">Datenschutz und Cookies</Link>.</p>
      </>
    ),
  },
  privacy: {
    title: "Datenschutz und Cookies",
    description: "Wie die Vila Pavlov personenbezogene Daten verarbeitet und Cookies verwendet.",
    body: (
      <>
        <h1>Datenschutz und Cookies</h1>
        {note}
        <h2>Verantwortliche Stelle</h2>
        <p>{provider.name}, Unternehmens-ID {provider.ico}, Sitz {provider.seat}. Kontakt: {mail}, {phone}.</p>
        <h2>Welche Daten wir verarbeiten und warum</h2>
        <ul>
          <li><strong>Anfrage</strong> (Name, E-Mail, Reisedaten, Personenzahl, Apartment, Nachricht): zur Beantwortung und Anbahnung der Unterkunft. Rechtsgrundlage sind vorvertragliche Maßnahmen und die Vertragserfüllung, bei anderen Fragen unser berechtigtes Interesse an einer Antwort.</li>
          <li><strong>Gästedaten</strong> (Identitäts- und Aufenthaltsdaten): zur Vertragserfüllung und Erfüllung gesetzlicher Pflichten, insbesondere Gästebuch für die Ortstaxe, Meldung ausländischer Gäste sowie Buchhaltungs- und Steuerunterlagen.</li>
          <li><strong>Spamschutz</strong> (IP-Adresse): unser berechtigtes Interesse an der Sicherheit der Website.</li>
          <li><strong>Reichweitenmessung und Marketing</strong> (Cookies und Gerätedaten): mit Ihrer Einwilligung.</li>
        </ul>
        <p>Die Angaben im Formular sind freiwillig, ohne sie können wir jedoch nicht antworten. Automatisierte Entscheidungen oder Profiling mit Rechtswirkung finden nicht statt.</p>
        <h2>Speicherdauer</h2>
        <ul>
          <li>Anfragen ohne nachfolgenden Aufenthalt: höchstens 1 Jahr ab dem letzten Kontakt.</li>
          <li>Gästebuch und Ausländerverzeichnis: 6 Jahre ab dem letzten Eintrag.</li>
          <li>Buchhaltungs- und Steuerunterlagen: gemäß den gesetzlichen Fristen.</li>
          <li>IP-Adresse zum Spamschutz: kurzzeitig im Arbeitsspeicher des Servers.</li>
          <li>Cookies: gemäß den Angaben in den Cookie-Einstellungen.</li>
        </ul>
        <h2>Empfänger der Daten</h2>
        <ul>
          <li>Resend – Versand der Nachrichten aus dem Kontaktformular.</li>
          <li>Anbieter von Webhosting und E-Mail.</li>
          <li>Google – Reichweitenmessung und Werbung (Google Tag Manager, Analytics, Ads).</li>
          <li>Usercentrics (Cookiebot) – Verwaltung der Cookie-Einwilligung.</li>
          <li>Behörden, soweit gesetzlich vorgeschrieben.</li>
        </ul>
        <p>Einige Empfänger können Daten außerhalb der EU verarbeiten, insbesondere in den USA. Die Übermittlung stützt sich auf einen Angemessenheitsbeschluss (EU–US Data Privacy Framework) oder Standardvertragsklauseln.</p>
        <h2>Ihre Rechte</h2>
        <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung und Datenübertragbarkeit sowie das Recht auf Widerspruch. Eine Einwilligung können Sie jederzeit widerrufen. Schreiben Sie an {contact.email}. Beschwerden können Sie beim <a href="https://uoou.gov.cz" target="_blank" rel="noopener noreferrer">tschechischen Amt für den Schutz personenbezogener Daten</a> einreichen.</p>
        <h2>Cookies</h2>
        <p>Notwendige Cookies sichern den Betrieb der Website. Präferenz-, Statistik- und Marketing-Cookies verwenden wir nur mit Ihrer Einwilligung, die Sie jederzeit ändern oder widerrufen können.</p>
      </>
    ),
  },
}

export default de
