"use client";

import Link from "next/link";
import { useActionState } from "react";
import { sendInquiry, type InquiryState } from "@/app/actions";
import { rooms } from "@/lib/site";

const field =
  "w-full border-0 border-b border-ink/70 bg-transparent px-2 py-3 text-[17px] text-ink outline-none transition placeholder:text-ink/80 focus:border-accent";

const initial: InquiryState = { status: "idle", message: "" };

export function ReservationForm() {
  const [state, action, pending] = useActionState(sendInquiry, initial);
  // Hibánál a szerver visszaküldi a beírt adatokat, ezekkel töltjük vissza a mezőket.
  const v = state.values;

  if (state.status === "success") {
    return (
      <div role="status" className="mt-12 max-w-[470px] border border-accent/40 bg-white p-8 sm:ml-8">
        <p className="font-script text-[46px] leading-none text-accent">Köszönjük!</p>
        <p className="mt-4 text-lg leading-relaxed">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="mt-12 max-w-[470px] space-y-5 sm:pl-8">
      {/* Robotcsapda, a látogatók nem látják */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Weboldal
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="block">
        <span className="sr-only">Név</span>
        <input name="name" defaultValue={v?.name} required maxLength={200} placeholder="Név" autoComplete="name" className={field} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">E-mail cím</span>
          <input
            name="email"
            type="email"
            defaultValue={v?.email}
            required
            maxLength={200}
            placeholder="E-mail cím"
            autoComplete="email"
            className={field}
          />
        </label>
        <label className="block">
          <span className="sr-only">Telefonszám</span>
          <input name="phone" type="tel" defaultValue={v?.phone} maxLength={40} placeholder="Telefonszám" autoComplete="tel" className={field} />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="px-2 text-sm text-ink/70">Érkezés</span>
          <input name="arrival" type="date" defaultValue={v?.arrival} required className={field} />
        </label>
        <label className="block">
          <span className="px-2 text-sm text-ink/70">Távozás</span>
          <input name="departure" type="date" defaultValue={v?.departure} required className={field} />
        </label>
      </div>
      <label className="block">
        <span className="sr-only">Vendégek száma</span>
        <select name="guests" key={`guests-${v?.guests ?? ""}`} defaultValue={v?.guests ?? ""} required className={field}>
          <option value="" disabled>
            Vendégek száma
          </option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <option key={n} value={n}>
              {n} fő
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="sr-only">Szoba</span>
        <select name="room" key={`room-${v?.room ?? ""}`} defaultValue={v?.room ?? ""} required className={field}>
          <option value="" disabled>
            Válasszon szobát
          </option>
          {rooms.map((room) => (
            <option key={room.name}>{room.name}</option>
          ))}
          <option>Az egész apartman</option>
        </select>
      </label>
      <label className="block">
        <span className="sr-only">Megjegyzés</span>
        <textarea name="message" defaultValue={v?.message} rows={2} maxLength={2000} placeholder="Megjegyzés (nem kötelező)" className={field} />
      </label>

      <label className="flex items-start gap-3 px-2 pt-2 leading-snug">
        <input
          type="checkbox"
          name="consent"
          required
          defaultChecked={v?.consent === "on"}
          className="mt-1 h-4 w-4 shrink-0 accent-accent"
        />
        <span>
          Elolvastam és elfogadom az{" "}
          <Link href="/adatkezeles" target="_blank" className="text-accent underline underline-offset-4">
            adatkezelési tájékoztatót
          </Link>
          , és hozzájárulok, hogy a megadott adataimat a megkeresésem megválaszolásához kezeljék.
        </span>
      </label>

      {state.status === "error" && (
        <p role="alert" className="border-l-2 border-accent bg-white px-4 py-3 text-accent">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="!mt-10 border border-accent px-9 py-3 font-serif text-xl text-accent transition hover:bg-accent hover:text-white disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Küldés..." : "Elérhetőség kérése"}
      </button>
    </form>
  );
}
