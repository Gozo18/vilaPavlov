/** @jest-environment node */
const mockSend = jest.fn()


jest.mock("resend", () => ({
  Resend: jest.fn().mockImplementation(() => ({
    emails: { send: (...args: unknown[]) => mockSend(...args) },
  })),
}))

import type { NextApiRequest, NextApiResponse } from "next"
import handler from "../pages/api/contact"

let ipCounter = 0
type CallOptions = {
  method?: string
  body?: Record<string, unknown>
  ip?: string
}

const call = async ({ method = "POST", body = {}, ip }: CallOptions = {}) => {
  const req = {
    method,
    body,
    headers: { "x-forwarded-for": ip || `10.0.0.${++ipCounter}` },
    socket: {},
  }
  const res = {
    statusCode: 0,
    payload: null as { success?: boolean; code?: string } | null,
    status(c: number) {
      this.statusCode = c
      return this
    },
    json(p: { success?: boolean; code?: string }) {
      this.payload = p
      return this
    },
  }
  await handler(
    req as unknown as NextApiRequest,
    res as unknown as NextApiResponse
  )
  return res
}

const valid = {
  name: "Jan Novák",
  email: "jan@example.cz",
  arrival: "2099-07-12",
  departure: "2099-07-15",
  guests: "2",
  apartment: "double",
  locale: "de",
  message: "Dobrý den, zajímá mě volný termín v srpnu.",
  website: "",
  elapsed: 10000,
}

beforeEach(() => {
  mockSend.mockReset()
  mockSend.mockResolvedValue({ data: { id: "1" } })
})

describe("POST /api/contact", () => {
  it("odmítne jiné metody než POST", async () => {
    const res = await call({ method: "GET" })
    expect(res.statusCode).toBe(405)
  })

  it("odešle platnou zprávu", async () => {
    const res = await call({ body: valid })
    expect(res.statusCode).toBe(200)
    expect(res.payload?.success).toBe(true)
    expect(mockSend).toHaveBeenCalledTimes(1)
    expect(mockSend.mock.calls[0][0].replyTo).toBe("jan@example.cz")
  })

  it("escapuje HTML v těle e-mailu", async () => {
    await call({ body: { ...valid, name: "<script>x</script>" } })
    const html = mockSend.mock.calls[0][0].html
    expect(html).not.toContain("<script>x</script>")
    expect(html).toContain("&lt;script&gt;")
  })

  it("honeypot: tváří se úspěšně, ale nic neodešle", async () => {
    const res = await call({ body: { ...valid, website: "http://spam.cz" } })
    expect(res.statusCode).toBe(200)
    expect(mockSend).not.toHaveBeenCalled()
  })

  it("příliš rychlé odeslání doručí označené jako možný spam", async () => {
    const res = await call({ body: { ...valid, elapsed: 500 } })
    expect(res.statusCode).toBe(200)
    expect(mockSend.mock.calls[0][0].subject).toContain("[Možný spam]")
  })

  it("požadavek bez času vyplnění neodešle nic", async () => {
    await call({ body: { ...valid, elapsed: undefined } })
    expect(mockSend).not.toHaveBeenCalled()
  })

  it("běžná zpráva není označena jako spam", async () => {
    await call({ body: valid })
    expect(mockSend.mock.calls[0][0].subject).not.toContain("spam")
  })

  it("krátký vzkaz bez termínu vrátí 400 s kódem důvodu", async () => {
    const res = await call({
      body: { ...valid, arrival: "", departure: "", message: "Volno?" },
    })
    expect(res.statusCode).toBe(400)
    expect(res.payload?.code).toBe("message")
  })

  it("neplatný e-mail vrátí 400", async () => {
    const res = await call({ body: { ...valid, email: "neplatny" } })
    expect(res.statusCode).toBe(400)
    expect(mockSend).not.toHaveBeenCalled()
  })

  it("předmět sestaví z termínu a doplní údaje do e-mailu", async () => {
    await call({ body: valid })
    const mail = mockSend.mock.calls[0][0]
    expect(mail.subject).toBe(
      "[vilaPavlov] : Poptávka 12. 7. 2099 – 15. 7. 2099 (3 noci), 2 os."
    )
    expect(mail.html).toContain("Dvoulůžkový")
    expect(mail.html).toContain("němčina")
  })

  it("jméno s novým řádkem se do předmětu nedostane", async () => {
    await call({ body: { ...valid, arrival: "", departure: "", name: "a\nBcc: x@y.cz" } })
    expect(mockSend.mock.calls[0][0].subject).not.toContain("\n")
  })

  it.each([
    ["chybí odjezd", { departure: "" }, "dates"],
    ["odjezd před příjezdem", { departure: "2099-07-11" }, "dates"],
    ["neexistující datum", { arrival: "2099-02-30" }, "dates"],
    ["příjezd v minulosti", { arrival: "2000-01-01" }, "past"],
    ["nesmyslný počet osob", { guests: "99" }, "guests"],
  ])("%s vrátí 400", async (_, change, code) => {
    const res = await call({ body: { ...valid, ...change } })
    expect(res.statusCode).toBe(400)
    expect(res.payload?.code).toBe(code)
    expect(mockSend).not.toHaveBeenCalled()
  })

  it("s termínem není vzkaz povinný", async () => {
    const res = await call({ body: { ...valid, message: "" } })
    expect(res.statusCode).toBe(200)
    expect(mockSend).toHaveBeenCalledTimes(1)
  })

  it("více odkazů ve zprávě doručí označené jako možný spam", async () => {
    const res = await call({
      body: { ...valid, message: "http://a.cz a také http://b.cz tady" },
    })
    expect(res.statusCode).toBe(200)
    expect(mockSend.mock.calls[0][0].subject).toContain("[Možný spam]")
  })

  it("čtvrtý požadavek ze stejné IP je omezen (429)", async () => {
    const ip = "192.168.9.9"
    for (let i = 0; i < 3; i++) await call({ body: valid, ip })
    const res = await call({ body: valid, ip })
    expect(res.statusCode).toBe(429)
  })

  it("chyba vrácená Resendem nehlásí úspěch ani neprozradí detail", async () => {
    mockSend.mockResolvedValueOnce({
      data: null,
      error: { name: "application_error", message: "tajný detail" },
    })
    jest.spyOn(console, "error").mockImplementation(() => {})
    const res = await call({ body: valid })
    expect(res.statusCode).toBe(502)
    expect(res.payload).toEqual({ success: false })
  })

  it("chyba Resendu vrátí 500", async () => {
    mockSend.mockRejectedValueOnce(new Error("boom"))
    jest.spyOn(console, "error").mockImplementation(() => {})
    const res = await call({ body: valid })
    expect(res.statusCode).toBe(500)
  })
})
