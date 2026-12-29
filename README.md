# vilaPavlov

Web penzionu Vila Pavlov (https://www.vilapavlov.cz). Next.js (pages router), TypeScript, SCSS moduly.

## Spuštění

```bash
npm install
npm run dev        # http://localhost:3000
npm test
npm run typecheck
npm run build
```

Kontaktní formulář posílá e-maily přes Resend, potřebuje proměnnou `RESEND_API_KEY` (`.env.local` lokálně, v produkci v nastavení Vercelu).

## Kde co upravit

| Co | Kde |
| --- | --- |
| Ceny, telefony, souřadnice, časy příjezdu a odjezdu | `data/content.tsx` |
| Texty webu (čeština, angličtina, němčina, polština) | `locales/*.ts` |
| Podmínky ubytování a ochrana údajů | `locales/legal/*.tsx` |
| Ověření a odeslání formuláře | `pages/api/contact.ts` |

Čeština je na `/`, ostatní jazyky na `/en`, `/de`, `/pl`. Po přidání stránky doplňte `public/sitemap.xml`.
