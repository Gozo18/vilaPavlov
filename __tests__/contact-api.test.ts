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
    payload: null as { success?: boolean } | null,
    status(c: number) {
      this.statusCode = c
      return this
    },
    json(p: { success?: boolean }) {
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
  subject: "Volný termín",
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

  it("příliš rychlé odeslání neodešle nic", async () => {
    const res = await call({ body: { ...valid, elapsed: 500 } })
    expect(res.statusCode).toBe(200)
    expect(mockSend).not.toHaveBeenCalled()
  })

  it("neplatný e-mail vrátí 400", async () => {
    const res = await call({ body: { ...valid, email: "neplatny" } })
    expect(res.statusCode).toBe(400)
    expect(mockSend).not.toHaveBeenCalled()
  })

  it("předmět s novým řádkem vrátí 400 (header injection)", async () => {
    const res = await call({ body: { ...valid, subject: "a\nBcc: x@y.cz" } })
    expect(res.statusCode).toBe(400)
  })

  it("více odkazů ve zprávě (spam) neodešle nic", async () => {
    const res = await call({
      body: { ...valid, message: "http://a.cz a také http://b.cz tady" },
    })
    expect(res.statusCode).toBe(200)
    expect(mockSend).not.toHaveBeenCalled()
  })

  it("čtvrtý požadavek ze stejné IP je omezen (429)", async () => {
    const ip = "192.168.9.9"
    for (let i = 0; i < 3; i++) await call({ body: valid, ip })
    const res = await call({ body: valid, ip })
    expect(res.statusCode).toBe(429)
  })

  it("chyba Resendu vrátí 500", async () => {
    mockSend.mockRejectedValueOnce(new Error("boom"))
    jest.spyOn(console, "error").mockImplementation(() => {})
    const res = await call({ body: valid })
    expect(res.statusCode).toBe(500)
  })
})
