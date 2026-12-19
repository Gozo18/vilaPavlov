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
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://consentcdn.cookiebot.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
          />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Quicksand:wght@500;600&family=Kaushan+Script&display=swap"
          />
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
