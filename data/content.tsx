import {
  FaUtensils,
  FaBath,
  FaSnowflake,
  FaWifi,
  FaBicycle,
  FaParking,
  FaWineGlassAlt,
  FaSun,
  FaLeaf,
  FaMoon,
  FaGlassCheers,
  FaDoorOpen,
} from "react-icons/fa"

// Data nezávislá na jazyce. Texty jsou v locales/.

export const contact = {
  phones: [
    { label: "+420 602 172 230", href: "tel:+420602172230" },
    { label: "+420 723 284 232", href: "tel:+420723284232" },
  ],
  email: "info@vilapavlov.cz",
  address: "Vila Pavlov, Zahradní 287, Pavlov 692\u00a001",
  // souřadnice adresy Zahradní 287 podle OpenStreetMap
  geo: { lat: 48.8700957, lng: 16.6664845 },
}

export const mapLinks = {
  map: "https://mapy.cz/zakladni?q=Zahradn%C3%AD%20287%2C%20Pavlov",
  navigate: `https://www.google.com/maps/dir/?api=1&destination=${contact.geo.lat},${contact.geo.lng}`,
}

// Pravidla pobytu – stejné hodnoty používá web, podmínky i data pro Google.
export const stay = {
  checkInFrom: "15:00",
  checkInTo: "20:00",
  checkOut: "10:00",
  quietFrom: "22:00",
  quietTo: "8:00",
}

// Identifikace provozovatele – zobrazuje se v patičce a na právních stránkách.
export const provider = {
  name: "Irena Šilinková",
  seat: "Podhradní 180, 692\u00a001 Pavlov",
  ico: "04795016",
}

export const rooms = [
  { id: "single", price: 1500, img: "/apartmany/pokoj-vyhled.jpg" },
  { id: "double", price: 1700, img: "/apartmany/pokoj-kuchynka.jpg" },
  { id: "quad", price: 3400, img: "/apartmany/postel-kvetiny.jpg" },
] as const

export const amenities = [
  { id: "kitchen", icon: <FaUtensils /> },
  { id: "bathroom", icon: <FaBath /> },
  { id: "ac", icon: <FaSnowflake /> },
  { id: "wifi", icon: <FaWifi /> },
  { id: "bikes", icon: <FaBicycle /> },
  { id: "parking", icon: <FaParking /> },
] as const

export const places = [
  { id: "mikulov", img: "/okoli/mikulov.jpg" },
  { id: "lednice", img: "/okoli/lednice.jpg" },
  { id: "valtice", img: "/okoli/valtice.jpg" },
  { id: "palava", img: "/okoli/palava.jpg" },
  { id: "hrady", img: "/okoli/hrady.jpg" },
  { id: "jezera", img: "/okoli/jezera.jpg" },
  { id: "pavlov", img: "/okoli/pavlov.jpg" },
] as const

export const events = [
  { id: "easter", icon: <FaWineGlassAlt /> },
  { id: "spring", icon: <FaLeaf /> },
  { id: "summer", icon: <FaSun /> },
  { id: "night", icon: <FaMoon /> },
  { id: "harvest", icon: <FaGlassCheers /> },
  { id: "november", icon: <FaDoorOpen /> },
] as const
