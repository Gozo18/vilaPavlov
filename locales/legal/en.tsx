import Link from "next/link"
import { contact, provider, stay } from "../../data/content"
import type { LegalTexts } from "./types"

const mail = <a href={`mailto:${contact.email}`}>{contact.email}</a>
const phone = <a href={contact.phones[0].href}>{contact.phones[0].label}</a>
const note = <p><em>This is a translation. The Czech version prevails.</em></p>

const en: LegalTexts = {
  terms: {
    title: "Accommodation terms",
    description: "Booking, payment, cancellation and house rules at Vila Pavlov.",
    body: (
      <>
        <h1>Accommodation terms</h1>
        {note}
        <h2>Provider</h2>
        <p>{provider.name}, Company ID {provider.ico}, registered address {provider.seat}. Accommodation is provided at Vila Pavlov, Zahradní 287, Pavlov. Contact: {mail}, {phone}.</p>
        <h2>Booking</h2>
        <p>An enquiry sent by form, e-mail or phone is not binding. The accommodation contract is concluded when we confirm your booking and you accept the confirmed terms. The confirmation states the dates, the apartment, the number of guests and the total price.</p>
        <h2>Price</h2>
        <p>Prices are per apartment per night and include the local tourist tax. Children who do not need their own bed stay free.</p>
        <h2>Cancellation</h2>
        <p>Cancel a booking by e-mail to {contact.email}. If we cancel the stay and do not offer a replacement that you accept, we refund everything you have paid.</p>
        <p>A contract for accommodation on specific dates is exempt from the consumer's right to withdraw from a distance contract within 14 days (Section 1837 of the Czech Civil Code).</p>
        <h2>Arrival and departure</h2>
        <ul>
          <li>Check-in: from {stay.checkInFrom} to {stay.checkInTo}</li>
          <li>Check-out: by {stay.checkOut}</li>
        </ul>
        <p>On arrival you give us the details we are required by law to record. Foreign guests present a travel document.</p>
        <h2>House rules</h2>
        <ul>
          <li>Quiet hours: {stay.quietFrom}–{stay.quietTo}</li>
          <li>Smoking: not allowed anywhere in the building</li>
          <li>Pets: not allowed</li>
          <li>Please report any damage immediately. The guest is liable for it.</li>
          <li>If a guest seriously breaches their obligations even after a warning, we may end the stay without notice.</li>
        </ul>
        <h2>Complaints and disputes</h2>
        <p>Report a defect as soon as possible, ideally during your stay, so that we can fix it. You may send a complaint to {contact.email}; we will settle it within 30 days. Consumers may contact the Czech Trade Inspection Authority as the out-of-court dispute resolution body (<a href="https://adr.coi.gov.cz" target="_blank" rel="noopener noreferrer">adr.coi.gov.cz</a>).</p>
        <h2>Personal data</h2>
        <p>How we handle it is described on the <Link href="/ochrana-osobnich-udaju">Privacy and cookies</Link> page.</p>
      </>
    ),
  },
  privacy: {
    title: "Privacy and cookies",
    description: "How Vila Pavlov processes personal data and uses cookies.",
    body: (
      <>
        <h1>Privacy and cookies</h1>
        {note}
        <h2>Data controller</h2>
        <p>{provider.name}, Company ID {provider.ico}, registered address {provider.seat}. Contact: {mail}, {phone}.</p>
        <h2>What we process and why</h2>
        <ul>
          <li><strong>Enquiry</strong> (name, e-mail, dates of stay, number of guests, apartment, message): to answer it and arrange accommodation. The legal basis is taking steps before entering into a contract and performing it; for other questions, our legitimate interest in replying.</li>
          <li><strong>Guest records</strong> (identity and stay details): to perform the contract and meet legal duties, in particular the register for the local tourist tax, reporting of foreign guests and keeping accounting and tax documents.</li>
          <li><strong>Spam protection</strong> (IP address): our legitimate interest in website security.</li>
          <li><strong>Analytics and marketing</strong> (cookies and device data): based on your consent.</li>
        </ul>
        <p>Providing data in the form is voluntary, but without it we cannot reply. We do not carry out automated decision-making or profiling with legal effects.</p>
        <h2>How long we keep data</h2>
        <ul>
          <li>Enquiries not followed by a stay: at most 1 year from the last communication.</li>
          <li>Guest register and register of foreign guests: 6 years from the last entry.</li>
          <li>Accounting and tax documents: for the period required by law.</li>
          <li>IP address for spam protection: briefly, in server memory.</li>
          <li>Cookies: for the periods shown in the cookie settings.</li>
        </ul>
        <h2>Who receives data</h2>
        <ul>
          <li>Resend – delivery of messages from the contact form.</li>
          <li>Providers of web hosting and e-mail.</li>
          <li>Google – analytics and advertising (Google Tag Manager, Analytics, Ads).</li>
          <li>Usercentrics (Cookiebot) – cookie consent management.</li>
          <li>Public authorities where required by law.</li>
        </ul>
        <p>Some of them may process data outside the European Union, in particular in the USA. Such transfers rely on an adequacy decision (EU–US Data Privacy Framework) or standard contractual clauses.</p>
        <h2>Your rights</h2>
        <p>You have the right of access, rectification, erasure, restriction and portability, and the right to object to processing based on legitimate interest. You can withdraw consent at any time. Just write to {contact.email}. You may lodge a complaint with the <a href="https://uoou.gov.cz" target="_blank" rel="noopener noreferrer">Czech Office for Personal Data Protection</a>.</p>
        <h2>Cookies</h2>
        <p>Necessary cookies keep the website working. We use preference, statistics and marketing cookies only with your consent, which you can change or withdraw at any time.</p>
      </>
    ),
  },
}

export default en
