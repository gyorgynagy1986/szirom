// Az oldal alapadatai egy helyen. A TODO-val jelölt értékek ideiglenesek,
// a tulajdonostól kapott adatokra kell cserélni őket.
export const site = {
  name: "Szirom Apartman",
  title: "Szirom Apartman - Szeged",
  // A sitemap "utoljára módosítva" dátuma. Nagyobb tartalmi frissítéskor átírandó.
  lastUpdated: "2026-12-04",
  url: "https://www.sziromapartman.hu",
  description:
    "Újonnan épült apartman Szeged csendes részén, Tápén: három klimatizált szoba, felszerelt konyha, ingyenes Wi-Fi, zárt udvar és zárt parkoló.",
  street: "Szirom utca 23. B",
  postalCode: "6753",
  city: "Szeged",
  phone: "+36 70 416 33 41", // a kapun lévő tábla alapján, ellenőrizni
  addressLines: ["6753 Szeged (Tápé)", "Szirom utca 23. B"], // a tábla alapján, ellenőrizni
  ntak: "MA26127918", // a tábla és a tanúsítvány alapján, ellenőrizni
  checkIn: "egyeztetés szerint", // TODO: érkezés időpontja
  checkOut: "egyeztetés szerint", // TODO: távozás időpontja
  mapQuery: "6753 Szeged, Szirom utca 23/B",
  // Adatkezelő (az adatkezelési tájékoztatóhoz)
  operator: {
    name: "Sötét Zsolt László",
    address: "6753 Szeged, Szirom utca 23.",
    email: "tlozs@icloud.com",
  },
  privacyEffective: "2026. december 3.",
};

export const nav = [
  { href: "#rolunk", label: "Rólunk" },
  { href: "#szobak", label: "Szobák" },
  { href: "#szolgaltatasok", label: "Szolgáltatások" },
  { href: "#galeria", label: "Galéria" },
  { href: "#blog", label: "Blog" },
  { href: "#kapcsolat", label: "Kapcsolat" },
];

export const rooms = [
  {
    name: "Négyágyas szoba",
    badge: "",
    image: "/images/szirom-27.jpg",
    alt: "Négyágyas szoba emeletes ágyakkal, íróasztallal és tévével",
    guests: "4 fő",
    photos: [27, 3, 18, 10, 8, 19], // 1-es szoba (sz1)
    beds: "Emeletes ágyak",
    text: "Családoknak és baráti társaságoknak: négy fekhely, íróasztal, tévé és klíma, saját előtérrel és zuhanyzós fürdőszobával.",
  },
  {
    name: "Franciaágyas szoba",
    badge: "",
    image: "/images/szirom-16.jpg",
    alt: "Franciaágyas szoba king-size ággyal és olvasólámpákkal",
    guests: "2 fő",
    photos: [16, 24, 25, 26, 29, 13, 4, 7, 2, 12, 14], // 2-es szoba (sz2)
    beds: "King-size ágy",
    text: "Kényelmes king-size ágy, íróasztal, tévé és minihűtő, saját előtérrel és kőburkolatos fürdőszobával. Pároknak ideális.",
  },
  {
    name: "Twin szoba",
    badge: "Hamarosan elérhető", // üresre állítva eltűnik a címke
    image: "/images/szirom-06.jpg",
    alt: "Világos szoba természetes fa bútorokkal és íróasztallal",
    guests: "2 fő",
    photos: [6, 17, 23], // 3-as szoba (a 06 és a 23 feltételezés)
    beds: "Két külön ágy",
    text: "Két különálló ággyal, természetes fa bútorokkal és íróasztallal. Kollégáknak, barátoknak vagy testvéreknek.",
  },
];

export const services = [
  { icon: "gate", title: "Zárt udvar", text: "Nyugodt, kívülről nem átjárható udvar." },
  { icon: "car", title: "Zárt parkoló", text: "Az autó biztonságban, az udvaron belül áll." },
  { icon: "wifi", title: "Ingyenes Wi-Fi", text: "Vezeték nélküli internet az egész házban." },
  { icon: "kitchen", title: "Felszerelt konyha", text: "Sütővel, mikróval és hűtővel, szabadon használható." },
  { icon: "bell", title: "Porta", text: "Érkezéskor és kérdés esetén is van kihez fordulni." },
  { icon: "snow", title: "Klimatizált szobák", text: "Nyáron hűvös, télen meleg minden szobában." },
] as const;

export const posts = [
  {
    category: "Szeged",
    title: "Mit érdemes megnézni Szegeden?",
    image: "/images/szeged-dom.jpg",
    alt: "A szegedi Dóm és a Dóm tér madártávlatból, háttérben a Tisza",
    position: "62% center",
    tall: true,
    text: "A Dóm tér és a Fogadalmi templom, a Móra Ferenc Múzeum, a Tisza-parti sétány és a Napfényfürdő Aquapolis mind könnyen elérhető tőlünk. Nyáron a Szabadtéri Játékok előadásai miatt is megéri Szegedre jönni.",
  },
  {
    category: "Közlekedés",
    title: "Tápéról a belvárosba busszal",
    image: "/images/szeged-busz.jpg",
    alt: "Kék 73Y jelzésű helyi busz egy megállóban",
    position: "center",
    tall: false,
    text: "Tápét a 73-as, 73Y, 74-es és 74Y jelzésű helyi buszok kötik össze a Mars téri autóbusz-állomással, így autó nélkül is kényelmesen bejuthat a városba. Indulás előtt érdemes megnézni az aktuális menetrendet.",
  },
  {
    category: "Apartman",
    title: "Csendes bázis a város szélén",
    image: "/images/szirom-32.jpg",
    alt: "A Szirom Apartman épülete az utca felől",
    position: "center",
    tall: false,
    text: "Tápé falusias nyugalma és Szeged közelsége egyszerre a miénk. Három szoba, közös konyha és étkező, zárt parkoló: családi látogatáshoz, munkához és városnézéshez is jó kiindulópont.",
  },
];

export const squares = [
  { src: "/images/szirom-19.jpg", alt: "Kézzel festett mosdótál fekete csapteleppel" },
  { src: "/images/szirom-03.jpg", alt: "Emeletes ágy felső szintje friss ágyneművel" },
  { src: "/images/szirom-14.jpg", alt: "Világító tükör és díszes mosdó a fürdőben" },
  { src: "/images/szirom-22.jpg", alt: "Beépített sütő és mikrohullámú sütő a konyhában" },
  { src: "/images/szirom-18.jpg", alt: "Kék és bézs előszobaszekrény törölközőkkel" },
];

export const heroSlides = [
  { src: "/images/szirom-16.jpg", alt: "Franciaágyas szoba a Szirom Apartmanban" },
  { src: "/images/szirom-31.jpg", alt: "" },
  { src: "/images/szirom-33.jpg", alt: "" },
  { src: "/images/szirom-20.jpg", alt: "" },
];

export const facts = [
  { value: "3", label: "klimatizált szoba" },
  { value: "8", label: "férőhely" },
  { value: "P", label: "zárt parkoló az udvaron" },
  { value: "Wi-Fi", label: "ingyenes internet" },
];
