import { Cormorant_Garamond, Quicksand, Kaushan_Script } from "next/font/google"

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

export const script = Kaushan_Script({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
})

