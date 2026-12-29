import type { NextApiRequest, NextApiResponse } from "next"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

const escapeHtml = (s: unknown) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const LINK_RE = /https?:\/\/|www\./gi

const APARTMENTS: Record<string, string> = {
  single: "Jednolůžkový",
  double: "Dvoulůžkový",
  quad: "Čtyřlůžkový",
}
const LANGUAGES: Record<string, string> = {
  cs: "čeština",
  en: "angličtina",
  de: "němčina",
  pl: "polština",
}

// "2027-07-12" -> Date (UTC), neplatné datum -> null
function parseDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const d = new Date(`${value}T00:00:00Z`)
  return !isNaN(d.getTime()) && d.toISOString().startsWith(value) ? d : null
}
const formatDate = (d: Date) =>
  `${d.getUTCDate()}. ${d.getUTCMonth() + 1}. ${d.getUTCFullYear()}`
const nightsLabel = (n: number) => `${n} ${n === 1 ? "noc" : n < 5 ? "noci" : "nocí"}`

// Jednoduchý limit na IP (v paměti; na serverless je to jen částečná ochrana)
const hits = new Map<string, number[]>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_HITS = 3
function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_HITS
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" })
  }
  try {
    const body = req.body || {}
    const { website, elapsed } = body
    const name = String(body.name || "").trim()
    const email = String(body.email || "").trim()
    const message = String(body.message || "").trim()
    const arrivalRaw = String(body.arrival || "")
    const departureRaw = String(body.departure || "")
    const guests = String(body.guests || "")
    const apartment = String(body.apartment || "")

    // Honeypot vyplněný = bot. Tvářit se, že vše proběhlo, ať se nezkouší dál.
    if (website) {
      return res.status(200).json({ success: true })
    }
    // Bez času vyplnění jde o požadavek mimo náš formulář
    if (typeof elapsed !== "number") {
      return res.status(200).json({ success: true })
    }

    // Validace – text hlášky si podle kódu doplní formulář ve svém jazyce
    const hasDates = Boolean(arrivalRaw || departureRaw)
    const arrival = parseDate(arrivalRaw)
    const departure = parseDate(departureRaw)
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Prague" }).format(new Date())
    const invalid =
      !name || name.length > 100
        ? "name"
        : !EMAIL_RE.test(email) || email.length > 200
        ? "email"
        : hasDates && (!arrival || !departure || departure <= arrival)
        ? "dates"
        : hasDates && arrivalRaw < today
        ? "past"
        : guests && !/^([1-9]|1[0-2])$/.test(guests)
        ? "guests"
        : message.length > 3000 || (!hasDates && message.length < 10)
        ? "message"
        : null
    if (invalid) {
      return res.status(400).json({ success: false, code: invalid })
    }

    // Předmět sestavíme z termínu
    let subject = `Dotaz z webu – ${name.replace(/\s+/g, " ")}`
    let term = ""
    if (arrival && departure) {
      const nights = Math.round((departure.getTime() - arrival.getTime()) / 86400000)
      term = `${formatDate(arrival)} – ${formatDate(departure)} (${nightsLabel(nights)})`
      subject = `Poptávka ${term}${guests ? `, ${guests} os.` : ""}`
    }
    const details = [
      ["Termín", term || "neuveden"],
      ["Počet osob", guests || "neuveden"],
      ["Apartmán", APARTMENTS[apartment] || "je jedno"],
      ["Jazyk webu", LANGUAGES[String(body.locale)] || "čeština"],
    ]

    // Podezřelé zprávy (rychlé odeslání, více odkazů) nezahazujeme,
    // mohl by to být skutečný host. Jen je označíme v předmětu.
    const suspicious =
      elapsed < 3000 || (message.match(LINK_RE) || []).length > 1

    const forwarded = req.headers["x-forwarded-for"]
    const ip =
      (Array.isArray(forwarded) ? forwarded[0] : forwarded || "")
        .split(",")[0]
        .trim() ||
      req.socket?.remoteAddress ||
      "unknown"
    if (rateLimited(ip)) {
      return res.status(429).json({
        success: false,
        code: "rate",
      })
    }

    // Resend při chybě nevyhazuje výjimku, vrací ji v { error }
    const { error } = await resend.emails.send({
      from: "info@vilapavlov.cz",
      to: ["info@vilapavlov.cz"],
      replyTo: email,
      subject: `${suspicious ? "[Možný spam] " : ""}[vilaPavlov] : ${subject}`,
      html: `
      <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
      <html lang="cs">
      <head>
        <meta charset="utf-8">
      
        <title>vilaPavlov</title>
        <meta name="description" content="vilaPavlov - contact form">
        <meta name="author" content="vilaPavlov">
      <meta http-equiv="Content-Type" content="text/html charset=UTF-8" />
      
        <link rel="stylesheet" href="css/styles.css?v=1.0">
      
      </head>
      
      <body>
        <div class="img-container" style="display: flex;justify-content: center;align-items: center;border-radius: 5px;overflow: hidden; font-family: 'helvetica', 'ui-sans';">              
              </div>
              <div class="container" style="margin-left: 20px;margin-right: 20px;">
              <h3>Máte nový e-mail od ${escapeHtml(name)}</h3>
              <h3>E-mailová adresa je: ${escapeHtml(email)} </h3>
              <div style="font-size: 16px;">
              ${details
                .map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`)
                .join("")}
              <p>Zpráva:</p>
              <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
              <br>
              </div>
              <p class="footer" style="font-size: 16px;padding-bottom: 20px;border-bottom: 1px solid #D1D5DB;">[vilaPavlov]</p>
              
              </div>
      </body>
      </html>`,
    })

    if (error) {
      console.error("Resend API error:", error)
      return res.status(502).json({ success: false })
    }

    return res.status(200).json({ success: true })
  } catch (error) {
    console.error("Contact form error:", error)
    return res.status(500).json({ success: false })
  }
}
