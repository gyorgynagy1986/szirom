import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Adatkezelési tájékoztató",
  description: "A Szirom Apartman weboldalának adatkezelési tájékoztatója.",
  alternates: { canonical: "/adatkezeles" },
};

const h2 = "mt-12 font-serif text-[28px] leading-tight text-ink";
const p = "mt-4 leading-relaxed";
const ul = "mt-4 list-disc space-y-2 pl-6 leading-relaxed";

export default function PrivacyPage() {
  const { operator } = site;

  return (
    <div>
      <header className="bg-plum-deep text-white">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-6 px-6 py-4">
          <Link href="/" aria-label="Vissza a főoldalra">
            <Logo className="h-10 sm:h-12" />
          </Link>
          <Link href="/" className="nav-link pb-1 text-[15px] font-medium uppercase tracking-wide">
            Vissza a főoldalra
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[820px] px-6 py-16 text-[17px]">
        <h1 className="font-serif text-[40px] leading-[1.1] text-ink sm:text-[52px]">Adatkezelési tájékoztató</h1>
        <p className="mt-4 text-ink/70">Hatályos: {site.privacyEffective} napjától</p>

        <p className={p}>
          Ez a tájékoztató azt mutatja be, hogy a {site.name} weboldala ({site.url.replace("https://", "")})
          milyen személyes adatokat kezel, milyen célból, mennyi ideig, és Önt milyen jogok illetik meg. Az
          adatkezelés az Európai Unió általános adatvédelmi rendelete (GDPR, 2016/679 rendelet) és az
          információs önrendelkezési jogról szóló 2011. évi CXII. törvény alapján történik.
        </p>

        <h2 className={h2}>1. Az adatkezelő</h2>
        <ul className={ul}>
          <li>Név: {operator.name}</li>
          <li>Cím: {operator.address}</li>
          <li>
            E-mail: <a href={`mailto:${operator.email}`} className="text-accent underline underline-offset-4">{operator.email}</a>
          </li>
          <li>
            Telefon: <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-accent underline underline-offset-4">{site.phone}</a>
          </li>
          <li>A szálláshely NTAK regisztrációs száma: {site.ntak}</li>
        </ul>

        <h2 className={h2}>2. Foglalási érdeklődés az űrlapon</h2>
        <p className={p}>
          Ha a weboldalon lévő űrlapon érdeklődik, az alábbi adatokat kezeljük, kizárólag azért, hogy a
          megkeresésére válaszolni tudjunk, és a foglalást egyeztessük Önnel.
        </p>
        <ul className={ul}>
          <li>Kezelt adatok: név, e-mail cím, telefonszám (nem kötelező), az érkezés és a távozás tervezett napja, a vendégek száma, a kiválasztott szoba, valamint a megjegyzésben megadott információk.</li>
          <li>Az adatkezelés célja: kapcsolatfelvétel, ajánlatadás, a foglalás előkészítése.</li>
          <li>Jogalap: az Ön hozzájárulása, amelyet az űrlap elküldésekor a jelölőnégyzet bejelölésével ad meg (GDPR 6. cikk (1) bekezdés a) pont), illetve a szerződés megkötését megelőzően az Ön kérésére tett lépések (GDPR 6. cikk (1) bekezdés b) pont).</li>
          <li>Megőrzési idő: ha a megkeresésből nem lesz foglalás, az adatokat legkésőbb a megkereséstől számított 1 éven belül töröljük. Ha foglalás jön létre, az azzal kapcsolatos adatokat a jogszabályokban előírt ideig őrizzük.</li>
          <li>Az adatok megadása önkéntes, de a név, az e-mail cím és a dátumok nélkül nem tudunk érdemben válaszolni.</li>
        </ul>
        <p className={p}>
          A hozzájárulását bármikor visszavonhatja az 1. pontban megadott elérhetőségeken. A visszavonás nem
          érinti a korábbi adatkezelés jogszerűségét.
        </p>

        <h2 className={h2}>3. Telefonos és e-mailes megkeresés</h2>
        <p className={p}>
          Ha telefonon vagy e-mailben keres minket, az így megadott adatait (név, telefonszám, e-mail cím, a
          megkeresés tartalma) ugyanazzal a céllal és ugyanannyi ideig kezeljük, mint az űrlapon küldött
          érdeklődések adatait.
        </p>

        <h2 className={h2}>4. Kik férhetnek hozzá az adatokhoz</h2>
        <p className={p}>
          Az adatokat az adatkezelő ismeri meg. Harmadik félnek nem adjuk el és nem adjuk át őket, az alábbi
          adatfeldolgozók azonban a weboldal működtetéséhez közreműködnek.
        </p>
        <ul className={ul}>
          <li>Nagy György egyéni vállalkozó (Studio Bromo, studiobromo.hu): a weboldal fejlesztése, tárhelye és üzemeltetése.</li>
          <li>Resend, Inc. (Amerikai Egyesült Államok): az űrlapon küldött érdeklődések e-mailben történő továbbítása az adatkezelőnek. Az adatok ennek során az Európai Unión kívülre kerülhetnek, a továbbítás megfelelő garanciák (az Európai Bizottság által elfogadott általános szerződési feltételek, illetve megfelelőségi határozat) mellett történik.</li>
          <li>Az adatkezelő e-mail szolgáltatója (Apple iCloud), ahová az érdeklődések megérkeznek.</li>
        </ul>

        <h2 className={h2}>5. Sütik és külső tartalmak</h2>
        <ul className={ul}>
          <li>A weboldal saját maga nem helyez el sütiket, és nem futtat látogatottságmérő vagy hirdetési kódot. Sütit kizárólag a beágyazott Google Térkép helyezhet el.</li>
          <li>A betűtípusok és a képek a saját szerverünkről töltődnek be.</li>
          <li>A főoldal alján lévő térkép a Google beágyazott szolgáltatása (Google Ireland Limited). A térkép megjelenítésekor a böngészője a Google szervereihez kapcsolódik, a Google megismeri az IP-címét, és sütiket helyezhet el az eszközén. Erről a Google adatvédelmi irányelvei adnak tájékoztatást (policies.google.com/privacy).</li>
        </ul>

        <h2 className={h2}>6. Szervernaplók</h2>
        <p className={p}>
          A weboldal kiszolgálása során a szerver technikai okokból naplózhatja a látogatás időpontját, a
          látogató IP-címét, a megnyitott oldal címét és a böngésző típusát. Ezeket az adatokat a weboldal
          biztonságos működtetéséhez fűződő jogos érdek alapján kezeljük (GDPR 6. cikk (1) bekezdés f) pont),
          és nem kapcsoljuk össze más adatokkal.
        </p>

        <h2 className={h2}>7. Adatkezelés a szálláshelyen</h2>
        <p className={p}>
          A szálláshely-szolgáltatók a vendégek érkezésekor jogszabályi kötelezettség alapján rögzítik a
          vendégek adatait. Erről az adatkezelésről a bejelentkezéskor, a helyszínen adunk tájékoztatást.
        </p>

        <h2 className={h2}>8. Az Ön jogai</h2>
        <p className={p}>Az 1. pontban megadott elérhetőségeken bármikor kérheti:</p>
        <ul className={ul}>
          <li>tájékoztatást arról, hogy milyen adatait kezeljük, és másolatot ezekről (hozzáférés);</li>
          <li>a pontatlan adatok helyesbítését;</li>
          <li>az adatai törlését;</li>
          <li>az adatkezelés korlátozását;</li>
          <li>az adatai kiadását széles körben használt, géppel olvasható formában (adathordozhatóság);</li>
          <li>továbbá tiltakozhat a jogos érdeken alapuló adatkezelés ellen.</li>
        </ul>
        <p className={p}>A kérésére indokolatlan késedelem nélkül, legkésőbb egy hónapon belül válaszolunk.</p>

        <h2 className={h2}>9. Jogorvoslat</h2>
        <p className={p}>
          Ha úgy látja, hogy az adatai kezelése nem felel meg a jogszabályoknak, kérjük, először keressen meg
          minket. Emellett panaszt tehet a Nemzeti Adatvédelmi és Információszabadság Hatóságnál, vagy
          bírósághoz fordulhat.
        </p>
        <ul className={ul}>
          <li>Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH)</li>
          <li>Cím: 1055 Budapest, Falk Miksa utca 9-11.</li>
          <li>Levelezési cím: 1363 Budapest, Pf. 9.</li>
          <li>E-mail: ugyfelszolgalat@naih.hu</li>
          <li>Honlap: www.naih.hu</li>
        </ul>

        <h2 className={h2}>10. A tájékoztató módosítása</h2>
        <p className={p}>
          A tájékoztatót szükség esetén módosítjuk, a mindenkor hatályos változat ezen az oldalon érhető el.
        </p>

        <p className="mt-14">
          <Link href="/" className="border border-accent px-8 py-3 font-serif text-xl text-accent transition hover:bg-accent hover:text-white">
            Vissza a főoldalra
          </Link>
        </p>
      </main>

      <footer className="bg-plum-deep px-6 py-4 text-center text-sm text-white">
        © 2026 {site.name}. Minden jog fenntartva.
      </footer>
    </div>
  );
}
