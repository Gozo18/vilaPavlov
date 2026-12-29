const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
]

// Statické soubory z /public nemají v názvu hash, proto 30 dní + revalidace
// (a ne rok "immutable", aby se vyměněná fotka rozumně rychle projevila).
const staticCache = "public, max-age=2592000, stale-while-revalidate=86400"

module.exports = {
  reactStrictMode: true,
  // čeština zůstává na původních adresách, ostatní jazyky mají /en, /de, /pl
  i18n: {
    locales: ["cs", "en", "de", "pl"],
    defaultLocale: "cs",
    localeDetection: false,
  },
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
  },
  async redirects() {
    return [{ source: "/ubytovani", destination: "/", permanent: true }]
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/:all*(jpg|jpeg|png|webp|avif|svg|ico|gif)",
        headers: [{ key: "Cache-Control", value: staticCache }],
      },
    ]
  },
}
