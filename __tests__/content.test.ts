import { rooms, places, events, amenities, contact } from "../data/content"
import fs from "fs"
import path from "path"

const exists = (p: string) => fs.existsSync(path.join(__dirname, "..", "public", p))

describe("obsah webu", () => {
  it("všechny obrázky ve datech existují v public/", () => {
    for (const item of [...rooms, ...places]) {
      expect(exists(item.img)).toBe(true)
      expect(item.alt.length).toBeGreaterThan(5)
    }
  })

  it("položky mají unikátní klíče", () => {
    expect(new Set(rooms.map((r) => r.name)).size).toBe(rooms.length)
    expect(new Set(places.map((p) => p.name)).size).toBe(places.length)
    expect(new Set(events.map((e) => e.what)).size).toBe(events.length)
    expect(new Set(amenities.map((a) => a.label)).size).toBe(amenities.length)
  })

  it("kontakt má telefony a e-mail", () => {
    expect(contact.phones.length).toBeGreaterThan(0)
    expect(contact.email).toMatch(/@/)
  })
})
