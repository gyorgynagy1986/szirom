"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Photo } from "@/lib/gallery";
import { Icon } from "./Icon";

// "Képek" gomb a szobakártyán, amely felugró ablakban mutatja a szoba fotóit.
export function RoomPhotos({ name, photos }: { name: string; photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const current = photos[index];
  const many = photos.length > 1;

  const step = (by: number) => setIndex((i) => (i + by + photos.length) % photos.length);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setIndex(0);
          dialog.current?.showModal();
        }}
        className="inline-flex items-center gap-2 border border-accent px-5 py-2 font-serif text-lg text-accent transition hover:bg-accent hover:text-white"
      >
        <Icon name="photos" className="h-5 w-5" />
        Képek ({photos.length})
      </button>

      <dialog
        ref={dialog}
        aria-label={`${name}, képek`}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto w-[min(1040px,94vw)] max-w-none select-none bg-white p-0 text-ink backdrop:bg-plum-deep/85"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
          <div>
            <h3 className="font-serif text-2xl">{name}</h3>
            <p className="text-sm text-ink/60">
              {index + 1} / {photos.length}
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Bezárás"
            className="flex h-11 w-11 items-center justify-center border border-plum text-plum transition hover:bg-plum hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="M5 5l14 14M19 5 5 19" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="relative h-[52vh] bg-mist sm:h-[62vh]">
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            fill
            sizes="(min-width: 1040px) 1040px, 94vw"
            draggable={false}
            className="modal-photo object-contain"
          />
          {many && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Előző kép"
                className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-plum shadow transition hover:bg-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M14.5 5 8 12l6.5 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Következő kép"
                className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-plum shadow transition hover:bg-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M9.5 5 16 12l-6.5 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          )}
        </div>

        {many && (
          <div className="flex gap-2 overflow-x-auto px-5 py-4 sm:px-7">
            {photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${i + 1}. kép`}
                aria-current={i === index}
                className={`relative h-16 w-24 shrink-0 outline-offset-2 transition ${
                  i === index ? "outline outline-2 outline-accent" : "opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={p.src} alt="" fill sizes="96px" draggable={false} className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </dialog>
    </>
  );
}
