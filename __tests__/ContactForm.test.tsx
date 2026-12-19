import { render, screen, waitFor } from "@testing-library/react"
import userEvent, { type UserEvent } from "@testing-library/user-event"
import ContactForm from "../components/ContactForm"

const fill = async (user: UserEvent) => {
  await user.type(screen.getByLabelText(/Jméno/), "Jan Novák")
  await user.type(screen.getByLabelText(/E-mail/), "jan@example.cz")
  await user.type(screen.getByLabelText(/Předmět/), "Termín")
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
