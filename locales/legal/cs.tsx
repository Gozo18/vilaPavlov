import Link from "next/link"
import { contact, provider, stay } from "../../data/content"
import type { LegalTexts } from "./types"

const cs: LegalTexts = {
  terms: {
    title: "Podmínky ubytování",
    description: "Rezervace, platba, storno a pravidla pobytu ve Vile Pavlov.",
    body: (
      <>
        <h1>Podmínky ubytování</h1>

        <h2>Ubytovatel</h2>
        <p>
          {provider.name}, IČO {provider.ico}, sídlo {provider.seat}. Ubytování
          poskytujeme ve Vile Pavlov, Zahradní 287, Pavlov. Kontakt:{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>,{" "}
          <a href={contact.phones[0].href}>{contact.phones[0].label}</a>.
        </p>

        <h2>Rezervace</h2>
        <p>
          Poptávka přes formulář, e-mailem nebo telefonem není závazná. Smlouva
          o ubytování je uzavřena ve chvíli, kdy vám rezervaci potvrdíme a vy
          potvrzené podmínky přijmete. Potvrzení obsahuje termín, apartmán,
          počet osob a celkovou cenu.
        </p>

        <h2>Cena</h2>
        <p>
          Ceny jsou za celý apartmán a noc a zahrnují místní poplatek z pobytu.
          Děti bez nároku na vlastní postel jsou ubytovány zdarma.
        </p>

        <h2>Zrušení rezervace</h2>
        <p>
          Rezervaci zrušíte e-mailem na {contact.email}. Pokud pobyt zrušíme my
          a nenabídneme náhradu, kterou přijmete, vrátíme vám vše, co jste
          zaplatili.
        </p>
        <p>
          Smlouva o ubytování na konkrétní termín je výjimkou z práva
          spotřebitele odstoupit do 14 dnů od smlouvy uzavřené na dálku (§ 1837
          občanského zákoníku).
        </p>

        <h2>Příjezd a odjezd</h2>
        <ul>
          <li>Příjezd: od {stay.checkInFrom} do {stay.checkInTo}</li>
          <li>Odjezd: do {stay.checkOut}</li>
        </ul>
        <p>
          Při příjezdu nám předáte údaje, které musíme ze zákona evidovat. Cizinci
          předloží cestovní doklad.
        </p>

        <h2>Pravidla pobytu</h2>
        <ul>
          <li>Noční klid: {stay.quietFrom}–{stay.quietTo}</li>
          <li>Kouření: zakázáno v celém objektu</li>
          <li>Domácí zvířata: nejsou povolena</li>
          <li>Způsobenou škodu nám prosím hned nahlaste. Host za ni odpovídá.</li>
          <li>
            Pokud host i po upozornění hrubě porušuje své povinnosti, můžeme
            ubytování ukončit bez výpovědní doby.
          </li>
        </ul>

        <h2>Reklamace a spory</h2>
        <p>
          Závadu nahlaste co nejdříve, ideálně ještě během pobytu, ať ji můžeme
          napravit. Reklamaci můžete poslat na {contact.email}; vyřídíme ji
          nejpozději do 30 dnů. Spotřebitel se může obrátit na Českou obchodní
          inspekci jako subjekt mimosoudního řešení sporů (
          <a href="https://adr.coi.gov.cz" target="_blank" rel="noopener noreferrer">
            adr.coi.gov.cz
          </a>
          ).
        </p>

        <h2>Osobní údaje</h2>
        <p>
          Jak s nimi nakládáme, popisuje stránka{" "}
          <Link href="/ochrana-osobnich-udaju">Ochrana osobních údajů a cookies</Link>.
        </p>
      </>
    ),
  },
  privacy: {
    title: "Ochrana osobních údajů a cookies",
    description: "Jak Vila Pavlov zpracovává osobní údaje a používá cookies.",
    body: (
      <>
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
            <strong>Dotaz nebo poptávka</strong> (jméno, e-mail, termín pobytu,
            počet osob, apartmán, text zprávy): k vyřízení dotazu a jednání o ubytování. Právním základem je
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
      </>
    ),
  },
}

export default cs
