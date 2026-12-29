import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent, { type UserEvent } from "@testing-library/user-event"
import ContactForm from "../components/ContactForm"

const fill = async (user: UserEvent) => {
  await user.type(screen.getByLabelText(/Jméno/), "Jan Novák")
  await user.type(screen.getByLabelText(/E-mail/), "jan@example.cz")
  await user.type(screen.getByLabelText(/Váš vzkaz/), "Zajímá mě volný termín.")
}

afterEach(() => {
  jest.restoreAllMocks()
})

describe("ContactForm", () => {
  it("vykreslí povinná pole a tlačítko", () => {
    render(<ContactForm />)
    expect(screen.getByLabelText(/Jméno/)).toBeRequired()
    expect(screen.getByLabelText(/E-mail/)).toBeRequired()
    expect(screen.getByRole("button", { name: "Odeslat" })).toBeEnabled()
  })

  it("po úspěšném odeslání ukáže potvrzení a vyčistí formulář", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      json: async () => ({ success: true }),
    })
    const user = userEvent.setup()
    render(<ContactForm />)
    await fill(user)
    await user.click(screen.getByRole("button", { name: "Odeslat" }))

    expect(await screen.findByText(/úspěšně odeslána/)).toBeInTheDocument()
    expect(global.fetch).toHaveBeenCalledWith(
      "/api/contact",
      expect.objectContaining({ method: "POST" })
    )
    expect(screen.getByLabelText(/Jméno/)).toHaveValue("")
  })

  it("ukáže důvod chyby ze serveru, telefon a zachová vyplněné údaje", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      json: async () => ({ success: false, code: "message" }),
    })
    const user = userEvent.setup()
    render(<ContactForm />)
    await fill(user)
    await user.click(screen.getByRole("button", { name: "Odeslat" }))

    expect(await screen.findByText(/alespoň o 10 znacích/)).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "+420 602 172 230" })).toHaveAttribute(
      "href",
      "tel:+420602172230"
    )
    expect(screen.getByLabelText(/Jméno/)).toHaveValue("Jan Novák")
  })

  it("s vyplněným termínem pošle data a nevyžaduje vzkaz", async () => {
    global.fetch = jest.fn().mockResolvedValue({ json: async () => ({ success: true }) })
    const user = userEvent.setup()
    render(<ContactForm />)
    await user.type(screen.getByLabelText(/Jméno/), "Jan Novák")
    await user.type(screen.getByLabelText(/E-mail/), "jan@example.cz")
    fireEvent.change(screen.getByLabelText("Příjezd"), { target: { value: "2099-07-12" } })
    fireEvent.change(screen.getByLabelText("Odjezd"), { target: { value: "2099-07-15" } })
    expect(screen.getByLabelText(/Váš vzkaz/)).not.toBeRequired()
    await user.click(screen.getByRole("button", { name: "Odeslat" }))

    const body = JSON.parse((global.fetch as jest.Mock).mock.calls[0][1].body)
    expect(body).toMatchObject({ arrival: "2099-07-12", departure: "2099-07-15", locale: "cs" })
  })

  it("při výpadku sítě ukáže chybu a znovu povolí tlačítko", async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error("offline"))
    const user = userEvent.setup()
    render(<ContactForm />)
    await fill(user)
    await user.click(screen.getByRole("button", { name: "Odeslat" }))

    expect(await screen.findByText(/Nastala chyba/)).toBeInTheDocument()
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Odeslat" })).toBeEnabled()
    )
  })
})
