import { Html, Head, Main, NextScript, type DocumentProps } from "next/document";
import { contact, rooms, stay } from "../data/content";
import { dictionaries, localeUrl, toLocale } from "../lib/i18n";

const prices = rooms.map((r) => r.price);
const priceRange = `${Math.min(...prices)}–${Math.max(...prices)} Kč`;
const photo = "https://www.vilapavlov.cz/_next/image?url=%2Fimage0.jpg&w=1920&q=75";

export default function Document({ __NEXT_DATA__ }: DocumentProps) {
  const locale = toLocale(__NEXT_DATA__.locale);

  return (
    <Html lang={locale}>
      <Head>
        {/* Google Consent Mode v2: výchozí stav před Cookiebotem a GTM */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: 'denied',
              functionality_storage: 'denied',
              personalization_storage: 'denied',
              security_storage: 'granted',
              wait_for_update: 500
            });
            gtag('set', 'ads_data_redaction', true);
          `,
          }}
        />
        <link rel="preconnect" href="https://consent.cookiebot.com" />
        <link rel="preconnect" href="https://consentcdn.cookiebot.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LodgingBusiness",
              name: "vila Pavlov",
              url: localeUrl(locale, "/"),
              description: dictionaries[locale].meta.description,
              address: {
                "@type": "PostalAddress",
                addressCountry: "CZ",
                addressLocality: "Pavlov",
                addressRegion: "Jižní Morava",
                postalCode: "69201",
                streetAddress: "Zahradní 287",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: contact.geo.lat,
                longitude: contact.geo.lng,
              },
              telephone: contact.phones[0].label,
              email: contact.email,
              checkinTime: stay.checkInFrom,
              checkoutTime: stay.checkOut,
              petsAllowed: false,
              photo,
              image: photo,
              priceRange,
            }),
          }}
        />
        <script
          async
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-cbid="90a93f73-b850-4682-a779-5cfd6d06c51d"
          data-blockingmode="auto"
          data-culture={locale.toUpperCase()}
          type="text/javascript"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
