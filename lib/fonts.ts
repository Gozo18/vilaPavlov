import { Cormorant_Garamond, Quicksand } from "next/font/google"

// Písma se při buildu stáhnou a servírují z vlastní domény (žádný požadavek na Google).
export const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  display: "swap",
})

export const sans = Quicksand({
  subsets: ["latin", "latin-ext"],
  display: "swap",
})
