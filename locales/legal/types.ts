import type { ReactNode } from "react"

type LegalPage = { title: string; description: string; body: ReactNode }
export type LegalTexts = { terms: LegalPage; privacy: LegalPage }
