import Link from "next/link"
import { contact, provider, stay } from "../../data/content"
import type { LegalTexts } from "./types"

const mail = <a href={`mailto:${contact.email}`}>{contact.email}</a>
const phone = <a href={contact.phones[0].href}>{contact.phones[0].label}</a>
const note = <p><em>To jest tłumaczenie. Wiążąca jest wersja czeska.</em></p>

const pl: LegalTexts = {
  terms: {
    title: "Warunki zakwaterowania",
    description: "Rezerwacja, płatność, anulowanie i regulamin pobytu w Vila Pavlov.",
    body: (
      <>
        <h1>Warunki zakwaterowania</h1>
        {note}
        <h2>Usługodawca</h2>
        <p>{provider.name}, numer identyfikacyjny {provider.ico}, siedziba {provider.seat}. Zakwaterowanie świadczymy w Vila Pavlov, Zahradní 287, Pavlov. Kontakt: {mail}, {phone}.</p>
        <h2>Rezerwacja</h2>
        <p>Zapytanie przez formularz, e-mail lub telefon nie jest wiążące. Umowa zostaje zawarta, gdy potwierdzimy rezerwację, a Państwo przyjmą potwierdzone warunki. Potwierdzenie zawiera termin, apartament, liczbę osób i cenę całkowitą.</p>
        <h2>Cena</h2>
        <p>Ceny dotyczą całego apartamentu za noc i zawierają opłatę miejscową. Dzieci bez własnego łóżka nocują bezpłatnie.</p>
        <h2>Anulowanie rezerwacji</h2>
        <p>Rezerwację można anulować e-mailem na adres {contact.email}. Jeśli to my odwołamy pobyt i nie zaproponujemy zamiennika, który Państwo przyjmą, zwrócimy wszystkie wpłaty.</p>
        <p>Umowa o zakwaterowanie w konkretnym terminie nie podlega prawu odstąpienia od umowy zawartej na odległość w ciągu 14 dni (§ 1837 czeskiego kodeksu cywilnego).</p>
        <h2>Przyjazd i wyjazd</h2>
        <ul>
          <li>Przyjazd: od {stay.checkInFrom} do {stay.checkInTo}</li>
          <li>Wyjazd: do {stay.checkOut}</li>
        </ul>
        <p>Przy przyjeździe podają Państwo dane, które mamy ustawowy obowiązek ewidencjonować. Cudzoziemcy okazują dokument podróży.</p>
        <h2>Regulamin pobytu</h2>
        <ul>
          <li>Cisza nocna: {stay.quietFrom}–{stay.quietTo}</li>
          <li>Palenie: zabronione w całym budynku</li>
          <li>Zwierzęta: nie są dozwolone</li>
          <li>Szkody prosimy zgłaszać od razu. Gość za nie odpowiada.</li>
          <li>Jeśli gość mimo upomnienia rażąco narusza obowiązki, możemy zakończyć pobyt bez wypowiedzenia.</li>
        </ul>
        <h2>Reklamacje i spory</h2>
        <p>Usterki prosimy zgłaszać jak najszybciej, najlepiej w trakcie pobytu. Reklamację można wysłać na {contact.email}; rozpatrzymy ją w ciągu 30 dni. Konsument może zwrócić się do Czeskiej Inspekcji Handlowej (<a href="https://adr.coi.gov.cz" target="_blank" rel="noopener noreferrer">adr.coi.gov.cz</a>).</p>
        <h2>Dane osobowe</h2>
        <p>Zasady opisuje strona <Link href="/ochrana-osobnich-udaju">Prywatność i pliki cookie</Link>.</p>
      </>
    ),
  },
  privacy: {
    title: "Prywatność i pliki cookie",
    description: "Jak Vila Pavlov przetwarza dane osobowe i używa plików cookie.",
    body: (
      <>
        <h1>Prywatność i pliki cookie</h1>
        {note}
        <h2>Administrator danych</h2>
        <p>{provider.name}, numer identyfikacyjny {provider.ico}, siedziba {provider.seat}. Kontakt: {mail}, {phone}.</p>
        <h2>Jakie dane przetwarzamy i po co</h2>
        <ul>
          <li><strong>Zapytanie</strong> (imię i nazwisko, e-mail, termin pobytu, liczba osób, apartament, wiadomość): aby odpowiedzieć i uzgodnić zakwaterowanie. Podstawą są działania przed zawarciem umowy i jej wykonanie, a przy innych pytaniach nasz uzasadniony interes.</li>
          <li><strong>Ewidencja gości</strong> (dane identyfikacyjne i o pobycie): wykonanie umowy i obowiązków ustawowych, w szczególności ewidencja opłaty miejscowej, zgłaszanie cudzoziemców oraz dokumenty księgowe i podatkowe.</li>
          <li><strong>Ochrona przed spamem</strong> (adres IP): nasz uzasadniony interes w bezpieczeństwie strony.</li>
          <li><strong>Statystyki i marketing</strong> (pliki cookie i dane o urządzeniu): na podstawie zgody.</li>
        </ul>
        <p>Podanie danych w formularzu jest dobrowolne, ale bez nich nie możemy odpowiedzieć. Nie podejmujemy zautomatyzowanych decyzji ani nie profilujemy ze skutkami prawnymi.</p>
        <h2>Jak długo przechowujemy dane</h2>
        <ul>
          <li>Zapytania, po których nie nastąpił pobyt: najwyżej 1 rok od ostatniego kontaktu.</li>
          <li>Książka ewidencyjna i rejestr cudzoziemców: 6 lat od ostatniego wpisu.</li>
          <li>Dokumenty księgowe i podatkowe: przez okres wymagany przepisami.</li>
          <li>Adres IP do ochrony przed spamem: krótko, w pamięci serwera.</li>
          <li>Pliki cookie: zgodnie z okresami w ustawieniach cookie.</li>
        </ul>
        <h2>Komu przekazujemy dane</h2>
        <ul>
          <li>Resend – wysyłka wiadomości z formularza kontaktowego.</li>
          <li>Dostawcy hostingu i poczty e-mail.</li>
          <li>Google – statystyki i reklama (Google Tag Manager, Analytics, Ads).</li>
          <li>Usercentrics (Cookiebot) – zarządzanie zgodą na cookie.</li>
          <li>Organy publiczne, jeśli wymaga tego prawo.</li>
        </ul>
        <p>Niektórzy odbiorcy mogą przetwarzać dane poza Unią Europejską, zwłaszcza w USA, na podstawie decyzji o adekwatności (EU–US Data Privacy Framework) lub standardowych klauzul umownych.</p>
        <h2>Państwa prawa</h2>
        <p>Przysługuje prawo dostępu, sprostowania, usunięcia, ograniczenia i przenoszenia danych oraz prawo sprzeciwu. Zgodę można w każdej chwili wycofać, pisząc na {contact.email}. Skargę można złożyć do <a href="https://uoou.gov.cz" target="_blank" rel="noopener noreferrer">czeskiego Urzędu Ochrony Danych Osobowych</a>.</p>
        <h2>Pliki cookie</h2>
        <p>Niezbędne pliki cookie zapewniają działanie strony. Plików preferencji, statystycznych i marketingowych używamy tylko za zgodą, którą można w każdej chwili zmienić lub wycofać.</p>
      </>
    ),
  },
}

export default pl
