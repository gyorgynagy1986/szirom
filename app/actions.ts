"use server";

import { rooms } from "@/lib/site";

export type InquiryValues = {
  name: string;
  email: string;
  phone: string;
  arrival: string;
  departure: string;
  guests: string;
  room: string;
  message: string;
  consent: string;
};

export type InquiryState = {
  status: "idle" | "success" | "error";
  message: string;
  // Hiba esetén visszaadjuk a beírt adatokat, hogy az űrlap ne ürüljön ki.
  values?: InquiryValues;
};

const text = (data: FormData, key: string, max = 200) =>
  String(data.get(key) ?? "")
    .trim()
    .slice(0, max);

// A foglalási űrlap feldolgozása: ellenőrzés, majd levélküldés a Resend API-n át.
export async function sendInquiry(_prev: InquiryState, data: FormData): Promise<InquiryState> {
  // Rejtett csapdamező: ember nem tölti ki, a robotok igen.
  if (text(data, "website")) {
    return { status: "success", message: "Köszönjük, hamarosan jelentkezünk!" };
  }

  const name = text(data, "name");
  const email = text(data, "email");
  const phone = text(data, "phone", 40);
  const arrival = text(data, "arrival", 10);
  const departure = text(data, "departure", 10);
  const guests = text(data, "guests", 2);
  const room = text(data, "room", 60);
  const message = text(data, "message", 2000);
  const consent = text(data, "consent", 2);

  const values: InquiryValues = { name, email, phone, arrival, departure, guests, room, message, consent };
  const fail = (text: string): InquiryState => ({ status: "error", message: text, values });

  const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);
  const roomNames = [...rooms.map((r) => r.name), "Az egész apartman"];

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail("Kérjük, adja meg a nevét és egy érvényes e-mail címet.");
  }
  if (!isDate(arrival) || !isDate(departure) || departure <= arrival) {
    return fail("Kérjük, ellenőrizze a dátumokat: a távozás az érkezés után legyen.");
  }
  if (!/^[1-8]$/.test(guests) || !roomNames.includes(room)) {
    return fail("Kérjük, válassza ki a vendégek számát és a szobát.");
  }

  if (consent !== "on") {
    return fail("A küldéshez kérjük, fogadja el az adatkezelési tájékoztatót.");
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Szirom Apartman <szirom@studiobromo.hu>";
  if (!apiKey || !to) {
    console.error("Hiányzik a RESEND_API_KEY vagy a CONTACT_TO_EMAIL környezeti változó.");
    return fail("Az üzenetküldés most nem elérhető. Kérjük, keressen minket telefonon.");
  }

  const body = [
    `Név: ${name}`,
    `E-mail: ${email}`,
    `Telefon: ${phone || "nem adta meg"}`,
    `Érkezés: ${arrival}`,
    `Távozás: ${departure}`,
    `Vendégek száma: ${guests}`,
    `Szoba: ${room}`,
    "",
    message || "(nincs megjegyzés)",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Foglalási érdeklődés: ${name} (${arrival} - ${departure})`,
        text: body,
      }),
    });
    if (!res.ok) {
      console.error("Resend hiba:", res.status, await res.text());
      return fail("Nem sikerült elküldeni az üzenetet. Kérjük, próbálja újra, vagy hívjon minket.");
    }
  } catch (err) {
    console.error("Resend hívás sikertelen:", err);
    return fail("Nem sikerült elküldeni az üzenetet. Kérjük, próbálja újra, vagy hívjon minket.");
  }

  return { status: "success", message: "Köszönjük az érdeklődést, hamarosan jelentkezünk!" };
}
