import { render, act } from "@testing-library/react"
import GoogleTags from "../components/GoogleTags"

const gtm = () => document.getElementById("gtm")

const consent = (statistics: boolean, event = "CookiebotOnConsentReady") => {
  window.Cookiebot = { consent: { statistics }, renew: jest.fn() }
  act(() => {
    window.dispatchEvent(new Event(event))
  })
}

afterEach(() => {
  gtm()?.remove()
  delete window.Cookiebot
  delete window.dataLayer
})

describe("GoogleTags", () => {
  it("bez souhlasu nic nenačte", () => {
    render(<GoogleTags />)
    expect(gtm()).toBeNull()
    consent(false, "CookiebotOnDecline")
    expect(gtm()).toBeNull()
  })

  it("po souhlasu načte GTM jen jednou", () => {
    render(<GoogleTags />)
    consent(true, "CookiebotOnAccept")
    consent(true)
    expect(document.querySelectorAll("#gtm")).toHaveLength(1)
    expect(gtm()).toHaveAttribute(
      "src",
      "https://www.googletagmanager.com/gtm.js?id=GTM-KWFWTMK4"
    )
  })

  it("načte GTM, když byl souhlas udělen dřív", () => {
    window.Cookiebot = { consent: { statistics: true }, renew: jest.fn() }
    render(<GoogleTags />)
    expect(gtm()).not.toBeNull()
  })
})
