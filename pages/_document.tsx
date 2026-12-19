import Document, { DocumentContext, Html, Head, Main, NextScript } from "next/document";

class MyDocument extends Document {
  static async getInitialProps(ctx: DocumentContext) {
    const initialProps = await Document.getInitialProps(ctx);
    return { ...initialProps };
  }

  render() {
    return (
      <Html lang='cs'>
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
            type='application/ld+json'
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Hotel",
                name: "vila Pavlov",
                description:
                  "Skoukromé ubytování ve vinařské obci Pavlov na úbočí Pálavských vrchů a nad Mušovskými jezery.",
                address: {
                  "@type": "PostalAddress",
                  addressCountry: "CZ",
                  addressLocality: "Pavlov",
                  addressRegion: "Jižní Morava",
                  postalCode: "69201",
                  streetAddress: "Zahradní 287",
                },
                telephone: "+420 602 172 230",
                photo:
                  "https://www.vilapavlov.cz/_next/image?url=%2Fimage0.jpg&w=1920&q=75",
                image:
                  "https://www.vilapavlov.cz/_next/image?url=%2Fimage0.jpg&w=1920&q=75",
                starRating: {
                  "@type": "Rating",
                  ratingValue: "3",
                },
                priceRange: "1.700,- Kč - 1.900,- Kč",
              }),
            }}
          />
          <script
            async
            id='Cookiebot'
            src='https://consent.cookiebot.com/uc.js'
            data-cbid='90a93f73-b850-4682-a779-5cfd6d06c51d'
            data-blockingmode='auto'
            type='text/javascript'
          />
        </Head>
        <body>
          <noscript
            dangerouslySetInnerHTML={{
              __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KWFWTMK4" height="0" width="0" style="display: none; visibility: hidden;" />`,
            }}
          />

          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
