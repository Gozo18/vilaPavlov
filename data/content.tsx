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

// Veškerý upravitelný obsah webu na jednom místě.

export const contact = {
  phones: [
    { label: "+420 602 172 230", href: "tel:+420602172230" },
    { label: "+420 723 284 232", href: "tel:+420723284232" },
  ],
  email: "info@vilapavlov.cz",
  address: "Vila Pavlov, Zahradní 287, Pavlov 692\u00a001",
}

// Identifikace provozovatele – zobrazuje se v patičce a na stránce o osobních údajích.
export const provider = {
  name: "Irena Šilinková",
  seat: "Podhradní 180, 692\u00a001 Pavlov",
  ico: "04795016",
  register: "Fyzická osoba zapsaná v živnostenském rejstříku",
}

export const rooms = [
  {
    name: "Jednolůžkový",
    desc: "Pro jednoho, s výhledem na hrady",
    price: "1 500",
    img: "/apartmany/pokoj-vyhled.jpg",
    alt: "Podkrovní apartmán s velkým oknem a výhledem na Pálavu",
  },
  {
    name: "Dvoulůžkový",
    desc: "Manželská postel, kuchyňka, koupelna",
    price: "1 700",
    img: "/apartmany/pokoj-kuchynka.jpg",
    alt: "Apartmán s manželskou postelí a kuchyňským koutem",
  },
  {
    name: "Čtyřlůžkový",
    desc: "Prostorný pro rodinu nebo čtyři přátele",
    price: "3 400",
    img: "/apartmany/postel-kvetiny.jpg",
    alt: "Postel s květinovým povlečením a ručníky",
  },
]

export const amenities = [
  { icon: <FaUtensils />, label: "Vlastní kuchyňka" },
  { icon: <FaBath />, label: "Vlastní koupelna" },
  { icon: <FaSnowflake />, label: "Klimatizace" },
  { icon: <FaWifi />, label: "Wi-Fi" },
  { icon: <FaBicycle />, label: "Úschovna kol" },
  { icon: <FaParking />, label: "Parkování" },
]

export const places = [
  {
    name: "Mikulov",
    desc: "Město pod zámkem a Svatým kopečkem, 8 km od Pavlova",
    img: "/okoli/mikulov.jpg",
    alt: "Pohled na Mikulov se zámkem ze Svatého kopečku",
  },
  {
    name: "Lednice",
    desc: "Pohádkový zámek v areálu UNESCO",
    img: "/okoli/lednice.jpg",
    alt: "Neogotický zámek v Lednici s okrasnými záhony",
  },
  {
    name: "Valtice",
    desc: "Barokní zámek a hlavní město vína",
    img: "/okoli/valtice.jpg",
    alt: "Barokní zámek ve Valticích s tvarovanými stromy",
  },
  {
    name: "Pálava",
    desc: "Vinice, skály a výhledy na celé okolí",
    img: "/okoli/palava.jpg",
    alt: "Pavlov pod Pálavou s vinicemi a zříceninou hradu",
  },
  {
    name: "Dívčí hrady",
    desc: "Zřícenina nad Pavlovem, procházka mezi vinicemi",
    img: "/okoli/hrady.jpg",
    alt: "Zřícenina Dívčích hradů nad vinicemi a střechami Pavlova",
  },
  {
    name: "Novomlýnské nádrže",
    desc: "Koupání, plachtění a dračí lodě",
    img: "/okoli/jezera.jpg",
    alt: "Novomlýnské nádrže pod Pálavou",
  },
  {
    name: "Vesnice Pavlov",
    desc: "Sklípky, vinaři a kostel nad jezerem",
    img: "/okoli/pavlov.jpg",
    alt: "Pavlov s kostelem a jezerem",
  },
]

export const events = [
  {
    icon: <FaWineGlassAlt />,
    when: "Velikonoce",
    what: "Velikonoční košt mladých vín",
    desc: "Ochutnávka nového ročníku přímo od místních vinařů.",
  },
  {
    icon: <FaLeaf />,
    when: "Jaro",
    what: "Jarní otevřené sklepy",
    desc: "Vinaři otevírají sklepy a nabízejí vína nového ročníku.",
  },
  {
    icon: <FaSun />,
    when: "Léto",
    what: "Léto otevřených sklepů",
    desc: "Sklepy v okolí otevírají dveře po celé léto.",
  },
  {
    icon: <FaMoon />,
    when: "Srpen",
    what: "Noční otevřené sklepy",
    desc: "Podvečerní a noční ochutnávky ve sklepích po celém okolí.",
  },
  {
    icon: <FaGlassCheers />,
    when: "Září",
    what: "Mikulovské vinobraní",
    desc: "Tradiční vinobraní v Mikulově s průvodem, burčákem a ochutnávkami.",
  },
  {
    icon: <FaDoorOpen />,
    when: "Listopad",
    what: "Otevřené sklepy",
    desc: "Příležitost nahlédnout do sklepů a ochutnat nová vína.",
  },
]
