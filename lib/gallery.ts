// A galéria összes képe, megjelenítési sorrendben. A számok a public/images
// mappában lévő szirom-NN.jpg fájlokra utalnak.
export type Photo = { n: number; src: string; alt: string; w: number; h: number };

export const gallery: Photo[] = [
  { n: 32, src: "/images/szirom-32.jpg", alt: "A Szirom Apartman épülete az utca felől", w: 1536, h: 1024 },
  { n: 16, src: "/images/szirom-16.jpg", alt: "Franciaágy fehér ágyneművel és olvasólámpákkal", w: 1536, h: 1024 },
  { n: 20, src: "/images/szirom-20.jpg", alt: "Modern, szürke konyha beépített sütővel és főzőlappal", w: 1536, h: 1024 },
  { n: 33, src: "/images/szirom-33.jpg", alt: "Az apartman épülete a térköves udvar felől", w: 1536, h: 1024 },
  { n: 24, src: "/images/szirom-24.jpg", alt: "Franciaágyas szoba virágmintás függönnyel", w: 1024, h: 1536 },
  { n: 31, src: "/images/szirom-31.jpg", alt: "Étkező kerek asztallal és négy székkel", w: 1536, h: 1024 },
  { n: 12, src: "/images/szirom-12.jpg", alt: "Fürdőszoba arany színű kőburkolattal", w: 1024, h: 1536 },
  { n: 27, src: "/images/szirom-27.jpg", alt: "Négyágyas szoba emeletes ágyakkal, íróasztallal és tévével", w: 1536, h: 1024 },
  { n: 38, src: "/images/szirom-38.jpg", alt: "Térköves, zárt udvar a ház mellett", w: 1536, h: 1024 },
  { n: 23, src: "/images/szirom-23.jpg", alt: "Olvasósarok fotellel a tetőablak alatt", w: 1024, h: 1536 },
  { n: 6, src: "/images/szirom-06.jpg", alt: "Világos szoba természetes fa ággyal és íróasztallal", w: 1536, h: 1024 },
  { n: 10, src: "/images/szirom-10.jpg", alt: "Zuhanykabin mintás csempével és fekete kerettel", w: 1024, h: 1536 },
  { n: 37, src: "/images/szirom-37.jpg", alt: "Kavicsos behajtó a zárt kapuval", w: 1024, h: 1536 },
  { n: 25, src: "/images/szirom-25.jpg", alt: "Szoba virágmintás függönnyel, íróasztallal és tévével", w: 1536, h: 1024 },
  { n: 22, src: "/images/szirom-22.jpg", alt: "Beépített sütő és mikrohullámú sütő a konyhában", w: 1024, h: 1536 },
  { n: 14, src: "/images/szirom-14.jpg", alt: "Világító tükör és kézzel festett mosdótál", w: 1024, h: 1536 },
  { n: 17, src: "/images/szirom-17.jpg", alt: "Szoba római rolóval, klímával és faliképpel", w: 1536, h: 1024 },
  { n: 21, src: "/images/szirom-21.jpg", alt: "Terrazzo lépcsőház mintás pihenővel", w: 1024, h: 1536 },
  { n: 26, src: "/images/szirom-26.jpg", alt: "Íróasztal két székkel, tévével és minihűtővel", w: 1536, h: 1024 },
  { n: 19, src: "/images/szirom-19.jpg", alt: "Kézzel festett mosdótál fekete csapteleppel", w: 1536, h: 1024 },
  { n: 7, src: "/images/szirom-07.jpg", alt: "Előtér szürke és sárga beépített szekrénnyel", w: 1024, h: 1536 },
  { n: 3, src: "/images/szirom-03.jpg", alt: "Emeletes ágy felső szintje friss ágyneművel", w: 1536, h: 1024 },
  { n: 8, src: "/images/szirom-08.jpg", alt: "Fürdőszoba szürke csempével és üvegfalú zuhannyal", w: 1024, h: 1536 },
  { n: 29, src: "/images/szirom-29.jpg", alt: "Szoba tévével, íróasztallal és minihűtővel", w: 1024, h: 1536 },
  { n: 11, src: "/images/szirom-11.jpg", alt: "Étkezősarok hűtővel és kerek asztallal", w: 1024, h: 1536 },
  { n: 18, src: "/images/szirom-18.jpg", alt: "Kék és bézs előszobaszekrény törölközőkkel", w: 1024, h: 1536 },
  { n: 13, src: "/images/szirom-13.jpg", alt: "Kitekintés a 2-es szobába a virágmintás függönnyel", w: 1024, h: 1536 },
  { n: 2, src: "/images/szirom-02.jpg", alt: "Fürdőszoba kőburkolattal és fekete keretes üvegzuhannyal", w: 1024, h: 1536 },
  { n: 4, src: "/images/szirom-04.jpg", alt: "Előtér sárga fogasfallal és ülőpaddal", w: 1024, h: 1536 },
  { n: 34, src: "/images/szirom-34.jpg", alt: "Antracit színű, zárt kapu a kavicsos beállóval", w: 1536, h: 1024 },
  { n: 1, src: "/images/szirom-01.jpg", alt: "Folyosó a porta ablakával és polccal", w: 1536, h: 1024 },
  { n: 28, src: "/images/szirom-28.jpg", alt: "A porta ablaka alatta polccal", w: 1024, h: 1536 },
  { n: 9, src: "/images/szirom-09.jpg", alt: "Bejárati ajtó kódos beléptetővel", w: 1024, h: 1536 },
  { n: 5, src: "/images/szirom-05.jpg", alt: "Folyosó a lépcsőkorláttal és a porta ablakával", w: 1536, h: 1024 },
  { n: 35, src: "/images/szirom-35.jpg", alt: "A kapu mozgásérzékelős lámpával", w: 1536, h: 1024 },
  { n: 36, src: "/images/szirom-36.jpg", alt: "A Szirom Apartman réztáblája a kapun", w: 1536, h: 1024 },
  { n: 39, src: "/images/szirom-39.jpg", alt: "A szálláshely bekeretezett minősítő tanúsítványa", w: 1074, h: 1464 },
];

export function photo(n: number): Photo {
  const found = gallery.find((p) => p.n === n);
  if (!found) throw new Error(`Nincs ilyen kép: ${n}`);
  return found;
}
