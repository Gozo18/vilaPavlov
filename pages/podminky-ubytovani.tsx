import Head from "next/head"
import Link from "next/link"
import Footer from "../components/sections/Footer"
import { contact, provider } from "../data/content"
import styles from "../styles/Home.module.scss"

export default function TermsPage() {
  return (
    <>
      <Head>
        <title>Podmínky ubytování | vilaPavlov</title>
        <meta
          name="description"
          content="Rezervace, platba, storno a pravidla pobytu ve Vile Pavlov."
        />
        <link rel="canonical" href="https://www.vilapavlov.cz/podminky-ubytovani" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
      </Head>
      <main className={styles.page}>
        <Link href="/">← Zpět na úvodní stránku</Link>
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
          <li>Příjezd: od 15:00 do 20:00</li>
          <li>Odjezd: do 10:00</li>
        </ul>
        <p>
          Při příjezdu nám předáte údaje, které musíme ze zákona evidovat. Cizinci
          předloží cestovní doklad.
        </p>

        <h2>Pravidla pobytu</h2>
        <ul>
          <li>Noční klid: 22:00–8:00</li>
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
      </main>
      <Footer />
    </>
  )
}
