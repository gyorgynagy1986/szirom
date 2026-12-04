import Image from "next/image";
import Link from "next/link";
import { GalleryMarquee } from "@/components/GalleryMarquee";
import { Header } from "@/components/Header";
import { Icon, IconBadge } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { MapEmbed } from "@/components/MapEmbed";
import { ReservationForm } from "@/components/ReservationForm";
import { Reveal } from "@/components/Reveal";
import { RoomPhotos } from "@/components/RoomPhotos";
import { SectionLabel } from "@/components/SectionLabel";
import { gallery, photo } from "@/lib/gallery";
import { facts, heroSlides, nav, posts, rooms, services, site, squares } from "@/lib/site";

const container = "mx-auto w-full max-w-[1180px] px-6";
const h2 = "font-serif text-[34px] leading-[1.15] text-ink sm:text-[42px]";

export default function Home() {
  return (
    <div id="top">
      <Header />

      <main>
        {/* Hero */}
        <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-plum-deep text-white">
          <div className="absolute inset-0">
            {heroSlides.map((slide, i) => (
              <div key={slide.src} className="hero-slide absolute inset-0" style={{ "--i": i } as React.CSSProperties}>
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  preload={i === 0}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-plum-deep/90 via-plum/70 to-plum/30" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-plum-deep/80 to-transparent" />

          <div className={`${container} relative flex flex-1 items-center pb-14 pt-44`}>
            <div className="max-w-[680px]">
              <p
                className="hero-in hidden font-script text-[60px] leading-none text-white/90 sm:block"
                style={{ "--d": "0.15s" } as React.CSSProperties}
              >
                Szeged-Tápé, a Tisza közelében
              </p>
              <h1
                className="hero-in font-serif text-[40px] leading-[1.06] sm:mt-3 sm:text-[78px]"
                style={{ "--d": "0.3s" } as React.CSSProperties}
              >
                Nyugodt szállás Szeged csendes részén
              </h1>
              <div
                className="hero-line mt-7 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.08em]"
                style={{ "--d": "0.6s" } as React.CSSProperties}
              >
                <span className="h-px w-16 bg-white/70" />
                Üdvözöljük a Szirom Apartmanban
                <span className="hidden h-px w-16 bg-white/70 sm:block" />
              </div>
              <p
                className="hero-in mt-6 max-w-[520px] text-lg leading-relaxed"
                style={{ "--d": "0.7s" } as React.CSSProperties}
              >
                Három klimatizált szoba, felszerelt konyha, zárt udvar és zárt parkoló. Szeged belvárosa
                innen néhány perc.
              </p>
              <div
                className="hero-in mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
                style={{ "--d": "0.85s" } as React.CSSProperties}
              >
                <a
                  href="#foglalas"
                  className="border border-white bg-white px-9 py-3 font-serif text-xl text-plum-deep transition hover:bg-transparent hover:text-white"
                >
                  Foglalok
                </a>
                <a href="#szobak" className="nav-link pb-1 font-serif text-xl">
                  Szobák megtekintése
                </a>
              </div>
            </div>
          </div>

          {/* Gyors tények a hero alján */}
          <div className="hero-in relative border-t border-white/25" style={{ "--d": "1.1s" } as React.CSSProperties}>
            <dl className={`${container} grid grid-cols-2 lg:grid-cols-4`}>
              {facts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={`flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-3 lg:py-7 ${
                    i > 0 ? "lg:border-l lg:border-white/25 lg:pl-8" : ""
                  } ${i % 2 === 1 ? "max-lg:border-l max-lg:border-white/25 max-lg:pl-5" : ""} ${
                    i > 1 ? "max-lg:border-t max-lg:border-white/25" : ""
                  }`}
                >
                  <dt className="order-2 text-sm leading-tight text-white/85 sm:text-base">{fact.label}</dt>
                  <dd className="order-1 whitespace-nowrap font-serif text-[30px] leading-none sm:text-[40px]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Bemutatkozás */}
        <section id="rolunk" className="py-24">
          <div className={container}>
            <Reveal className="mx-auto max-w-[680px] text-center">
              <h2 className={h2}>A Szirom azoknak szól, akik pihenni és felfedezni is szeretnének</h2>
              <p className="mt-8 font-script text-[58px] leading-none text-accent">Otthon, távol otthonról</p>
            </Reveal>

            <div className="mt-20 grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
              <Reveal>
                <h2 className={h2}>Falusias csend, a város közelében</h2>
                <SectionLabel>A Szirom Apartmanról</SectionLabel>
                <p className="mt-7 max-w-[500px] text-lg leading-relaxed">
                  Apartmanunk Tápén, Szeged csendes, kertvárosi részén várja vendégeit. Újonnan
                  épült, világos szobák, igényes fürdők és közös konyha: minden megvan, ami egy
                  kényelmes hétvégéhez vagy hosszabb tartózkodáshoz kell.
                </p>
                <ul className="mt-9 space-y-7">
                  {[
                    {
                      icon: "gate",
                      title: "Zárt udvar és parkoló",
                      text: "Autójával az udvarra állhat be, zárt kapu mögé.",
                    },
                    {
                      icon: "pin",
                      title: "Szeged közel van",
                      text: "A belváros autóval és helyi busszal is gyorsan elérhető.",
                    },
                    {
                      icon: "kitchen",
                      title: "Konyha és étkező",
                      text: "Főzhet, reggelizhet, ahogy otthon is tenné.",
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex items-center gap-4">
                      <IconBadge name={item.icon} />
                      <div>
                        <h3 className="font-serif text-[22px] text-ink">{item.title}</h3>
                        <p className="mt-1 max-w-[400px] leading-relaxed">{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={150} className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/szirom-23.jpg"
                  alt="Olvasósarok fotellel a tetőablak alatt"
                  fill
                  sizes="(min-width: 1024px) 580px, 100vw"
                  className="object-cover"
                />
              </Reveal>
            </div>
          </div>
        </section>

        {/* Szobák */}
        <section id="szobak" className="bg-mist py-24">
          <div className={container}>
            <Reveal className="grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className={h2}>Nézzen körül, és válassza ki az Önhöz illő szobát</h2>
                <SectionLabel>Szobáink</SectionLabel>
              </div>
              <div>
                <p className="text-lg leading-relaxed">
                  Három külön szobánk összesen nyolc vendéget fogad. Kivehetők egyenként, de nagyobb
                  társaságnak az egész apartman is foglalható.
                </p>
                <a
                  href="#foglalas"
                  className="mt-7 inline-block border border-accent px-9 py-3 font-serif text-xl text-accent transition hover:bg-accent hover:text-white"
                >
                  Foglalás
                </a>
              </div>
            </Reveal>

            <div className="mt-16 grid gap-x-5 gap-y-14 md:grid-cols-3">
              {rooms.map((room, i) => (
                <Reveal key={room.name} delay={i * 120}>
                  <article>
                    <div className="group relative aspect-[10/11] overflow-hidden">
                      <Image
                        src={room.image}
                        alt={room.alt}
                        fill
                        sizes="(min-width: 768px) 380px, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {room.badge && (
                        <span className="absolute left-0 top-5 bg-accent px-5 py-2 text-[13px] font-medium uppercase tracking-[0.08em] text-white shadow-md">
                          {room.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-5 font-serif text-[22px] text-ink">{room.name}</h3>
                    <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-ink/85">
                      <span className="flex items-center gap-2">
                        <Icon name="guests" className="h-6 w-6" />
                        {room.guests}
                      </span>
                      <span className="flex items-center gap-2">
                        <Icon name="bed" className="h-6 w-6" />
                        {room.beds}
                      </span>
                      <span className="flex items-center gap-2">
                        <Icon name="snow" className="h-6 w-6" />
                        Klíma
                      </span>
                    </p>
                    <p className="mt-4 leading-relaxed">{room.text}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <RoomPhotos name={room.name} photos={room.photos.map(photo)} />
                      <a href="#foglalas" className="text-accent underline-offset-4 hover:underline">
                        Érdekel ez a szoba
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Galéria */}
        <section id="galeria" className="py-24">
          <Reveal className={`${container} text-center`}>
            <h2 className={h2}>Pillantson be hozzánk</h2>
            <SectionLabel center>Galéria</SectionLabel>
          </Reveal>
          <Reveal className="mt-12">
            <GalleryMarquee images={gallery} />
          </Reveal>
        </section>

        {/* Szolgáltatások */}
        <section id="szolgaltatasok" className="pb-24">
          <div className={`${container} grid gap-12 lg:grid-cols-[1.1fr_1fr]`}>
            <Reveal>
              <h2 className={h2}>Itt minden a kényelmét szolgálja</h2>
              <SectionLabel>Szolgáltatásaink</SectionLabel>
              <ul className="mt-12 grid gap-x-6 gap-y-9 sm:grid-cols-2">
                {services.map((s) => (
                  <li key={s.title} className="flex items-center gap-4">
                    <IconBadge name={s.icon} />
                    <div>
                      <h3 className="font-serif text-[21px] text-ink">{s.title}</h3>
                      <p className="mt-1 leading-snug">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="relative mt-14 aspect-[3/2]">
                <Image
                  src="/images/szirom-20.jpg"
                  alt="Modern konyha beépített sütővel és főzőlappal"
                  fill
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="grid gap-5">
                <div className="relative aspect-[3/2]">
                  <Image
                    src="/images/szirom-31.jpg"
                    alt="Étkező kerek asztallal és négy székkel"
                    fill
                    sizes="(min-width: 1024px) 540px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[5/6]">
                  <Image
                    src="/images/szirom-11.jpg"
                    alt="Étkezősarok hűtővel és kerek asztallal"
                    fill
                    sizes="(min-width: 1024px) 540px, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="mt-8 font-script text-[54px] leading-[1.05] text-accent">
                Egy hely, ahol igazán megpihenhet.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Kiemelt sáv: zárt udvar és parkoló */}
        <section className="grid bg-plum text-white lg:grid-cols-[1.2fr_1fr]">
          <div className="relative overflow-hidden">
            <Image
              src="/images/szirom-34.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover opacity-15"
            />
            <Reveal className="relative ml-auto flex max-w-[700px] items-stretch px-6 py-20 lg:py-28">
              <p
                className="hidden rotate-180 border-l border-white/80 pl-6 text-center font-serif text-[84px] leading-none sm:block"
                style={{ writingMode: "vertical-rl" }}
              >
                Parkolás
              </p>
              <div className="sm:pl-8">
                <h2 className="font-serif text-[52px] leading-[1.1] sm:text-[72px]">Zárt udvar, saját hely</h2>
                <p className="mt-8 text-[17px] font-medium uppercase tracking-wide">
                  Térköves parkoló a kapun belül
                </p>
                <p className="mt-8 max-w-[340px] text-lg leading-relaxed">
                  Érkezés után az autó a zárt kapu mögött, a ház melletti térköves udvaron pihenhet.
                  Nem kell az utcán helyet keresnie.
                </p>
              </div>
            </Reveal>
          </div>
          <div className="relative min-h-[320px]">
            <Image
              src="/images/szirom-38.jpg"
              alt="Térköves, zárt udvar parkolóhelyekkel a ház mellett"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </section>

        {/* Foglalás */}
        <section id="foglalas" className="bg-mist py-24">
          <div className={`${container} grid items-center gap-14 lg:grid-cols-2`}>
            <Reveal>
              <h2 className={h2}>Néhány kattintás, és már várjuk is</h2>
              <SectionLabel>Foglalás</SectionLabel>
              <p className="mt-8 max-w-[470px] text-lg leading-relaxed sm:pl-8">
                Küldje el az űrlapot, vagy hívjon minket telefonon:
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="mt-2 flex items-center gap-3 font-serif text-[30px] leading-none text-accent hover:underline"
                >
                  <Icon name="phone" className="h-7 w-7" />
                  {site.phone}
                </a>
              </p>
              <ReservationForm />
            </Reveal>
            <Reveal delay={150} className="relative">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/szirom-24.jpg"
                  alt="Franciaágyas szoba virágmintás függönnyel"
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="absolute -left-4 bottom-6 -rotate-12 font-script text-[52px] leading-[1.05] text-accent sm:-left-20 sm:text-[60px]">
                Foglaljon, és
                <br />
                érezze jól magát!
              </p>
            </Reveal>
          </div>
        </section>

        {/* Blog */}
        <section id="blog" className="py-24">
          <div className={container}>
            <Reveal className="text-center">
              <h2 className={h2}>Tippek és hasznos tudnivalók</h2>
              <SectionLabel center>Szeged és környéke</SectionLabel>
            </Reveal>
            <div className="mt-14 grid gap-x-16 gap-y-14 md:grid-cols-2">
              <Reveal>
                <PostCard post={posts[0]} />
              </Reveal>
              <div className="space-y-14">
                <Reveal delay={120}>
                  <PostCard post={posts[1]} />
                </Reveal>
                <Reveal delay={200}>
                  <PostCard post={posts[2]} />
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Képsor */}
        <section className="pb-24">
          <Reveal className="text-center">
            <h2 className={h2}>Apró részletek</h2>
            <SectionLabel center>Amikre büszkék vagyunk</SectionLabel>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-[1700px] grid-cols-2 gap-4 px-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8">
            {squares.map((img, i) => (
              <Reveal
                key={img.src}
                delay={i * 90}
                className={`relative aspect-square ${i === 4 ? "max-sm:hidden" : ""}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover"
                />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Térkép */}
        <section id="terkep" aria-labelledby="terkep-cim">
          <Reveal className="pb-12 text-center">
            <h2 id="terkep-cim" className={h2}>
              Itt talál minket
            </h2>
            <SectionLabel center>{site.addressLines.join(", ")}</SectionLabel>
          </Reveal>
          <MapEmbed />
        </section>
      </main>

      {/* Lábléc */}
      <footer id="kapcsolat" className="bg-plum text-white">
        <div className="mx-auto max-w-[1180px] px-6 pb-14 pt-12 text-center">
          <nav aria-label="Lábléc navigáció" className="flex flex-wrap justify-center gap-x-7 gap-y-2 font-medium">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:underline">
                {item.label}
              </a>
            ))}
          </nav>
          {/* Az ügyfél teljes logója (a public/logo-big-footer.png szorosra vágott változata) */}
          <div className="mt-10 flex items-center gap-6">
            <span className="h-px flex-1 bg-white/80" />
            <Image
              src="/logo-footer.png"
              alt="Szirom Apartman, Tisza, Szeged"
              width={760}
              height={593}
              sizes="(min-width: 640px) 320px, 240px"
              className="h-auto w-[240px] sm:w-[320px]"
            />
            <span className="h-px flex-1 bg-white/80" />
          </div>
          <div className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/80">
            <div className="px-4">
              <h2 className="font-serif text-xl uppercase">Kapcsolat</h2>
              <p className="mt-4 font-medium leading-relaxed">
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:underline">
                  {site.phone}
                </a>
                <br />
                <a href="#foglalas" className="hover:underline">
                  Üzenet küldése
                </a>
              </p>
            </div>
            <div className="px-4">
              <h2 className="font-serif text-xl uppercase">Cím</h2>
              <p className="mt-4 font-medium leading-relaxed">
                {site.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
            <div className="px-4">
              <h2 className="font-serif text-xl uppercase">Érkezés és távozás</h2>
              <p className="mt-4 font-medium leading-relaxed">
                Érkezés: {site.checkIn}
                <br />
                Távozás: {site.checkOut}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-plum-deep px-6 py-4 text-sm">
          <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <p>
              © 2026 {site.name}. Minden jog fenntartva. NTAK regisztrációs szám: {site.ntak}
            </p>
            <p className="text-white/75">
              <Link href="/adatkezeles" className="text-white underline-offset-4 hover:underline">
                Adatkezelési tájékoztató
              </Link>
              <span className="mx-2">|</span>
              Készítette:{" "}
              <a
                href="https://studiobromo.hu"
                target="_blank"
                rel="noopener"
                className="text-white underline-offset-4 hover:underline"
              >
                studiobromo.hu
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function PostCard({ post }: { post: (typeof posts)[number] }) {
  return (
    <article>
      <div className={`relative ${post.tall ? "aspect-[5/6]" : "aspect-[3/2]"}`}>
        <Image
          src={post.image}
          alt={post.alt}
          fill
          sizes="(min-width: 768px) 540px, 100vw"
          className="object-cover"
          style={{ objectPosition: post.position }}
        />
      </div>
      <p className="mt-6 text-accent">{post.category}</p>
      <h3 className="mt-3 font-serif text-[26px] leading-snug text-ink">{post.title}</h3>
      <p className="mt-3 max-w-[520px] leading-relaxed">{post.text}</p>
    </article>
  );
}
