import { rooms, places, events, amenities, contact } from "../data/content"
import { dictionaries, locales } from "../lib/i18n"
import fs from "fs"
import path from "path"

const exists = (p: string) => fs.existsSync(path.join(__dirname, "..", "public", p))
const ids = (items: ReadonlyArray<{ id: string }>) => items.map((i) => i.id).sort()

describe("obsah webu", () => {
  it("všechny obrázky ve datech existují v public/", () => {
    for (const item of [...rooms, ...places]) {
      expect(exists(item.img)).toBe(true)
    }
  })

  it("každý jazyk má texty ke všem položkám a fotkám", () => {
    for (const locale of locales) {
      const t = dictionaries[locale]
      expect(Object.keys(t.rooms.items).sort()).toEqual(ids(rooms))
      expect(Object.keys(t.rooms.amenities).sort()).toEqual(ids(amenities))
      expect(Object.keys(t.area.places).sort()).toEqual(ids(places))
      expect(Object.keys(t.events.items).sort()).toEqual(ids(events))
      expect(t.gallery.photos).toHaveLength(15)
    }
  })

  it("kontakt má telefony a e-mail", () => {
    expect(contact.phones.length).toBeGreaterThan(0)
    expect(contact.email).toMatch(/@/)
  })
})
