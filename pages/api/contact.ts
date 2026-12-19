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
    const subject = String(body.subject || "").trim()
    const message = String(body.message || "").trim()

    // Honeypot vyplněný = bot. Tvářit se, že vše proběhlo, ať se nezkouší dál.
    if (website) {
      return res.status(200).json({ success: true })
    }
    // Příliš rychlé odeslání (< 3 s) = bot
    if (typeof elapsed !== "number" || elapsed < 3000) {
      return res.status(200).json({ success: true })
    }

    // Validace
    if (
      !name || name.length > 100 ||
      !EMAIL_RE.test(email) || email.length > 200 ||
      !subject || subject.length > 150 || /[\r\n]/.test(subject) ||
      message.length < 10 || message.length > 3000
    ) {
      return res.status(400).json({ success: false, error: "Neplatná data" })
    }
    // Spam typicky obsahuje odkazy
    if ((message.match(LINK_RE) || []).length > 1) {
      return res.status(200).json({ success: true })
    }

    const forwarded = req.headers["x-forwarded-for"]
    const ip =
      (Array.isArray(forwarded) ? forwarded[0] : forwarded || "")
        .split(",")[0]
        .trim() ||
      req.socket?.remoteAddress ||
      "unknown"
    if (rateLimited(ip)) {
      return res.status(429).json({ success: false, error: "Příliš mnoho požadavků" })
    }

    const data = await resend.emails.send({
      from: "info@vilapavlov.cz",
      to: ["info@vilapavlov.cz"],
      replyTo: email,
      subject: `[vilaPavlov] : ${subject}`,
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
              <p>Zpráva:</p>
              <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
              <br>
              </div>
              <p class="footer" style="font-size: 16px;padding-bottom: 20px;border-bottom: 1px solid #D1D5DB;">[vilaPavlov]</p>
              
              </div>
      </body>
      </html>`,
    })

    return res.status(200).json({ success: true, data })
  } catch (error) {
    console.error("Resend API error:", error)
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    })
  }
}
