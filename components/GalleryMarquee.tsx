"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Photo } from "@/lib/gallery";

// Magától balra úszó képsor, amely egérrel és ujjal is húzható.
// A képek kétszer szerepelnek egymás után, így a mozgás végtelenített.
export function GalleryMarquee({ images }: { images: Photo[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const state = useRef({
    offset: 0,
    nudge: 0,
    dragging: false,
    hover: false,
    visible: true,
    startX: 0,
    startOffset: 0,
    resumeAt: 0,
  });

  useEffect(() => {
    const el = track.current;
    const box = wrap.current;
    if (!el || !box) return;
    const s = state.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(([entry]) => {
      s.visible = entry.isIntersecting;
    });
    io.observe(box);

    let raf = 0;
    let last = performance.now();
    const frame = (t: number) => {
      const dt = Math.min(t - last, 60);
      last = t;
      if (s.visible) {
        if (!s.dragging) {
          if (s.nudge !== 0) {
            const step = Math.sign(s.nudge) * Math.min(Math.abs(s.nudge), dt * 1.8);
            s.offset += step;
            s.nudge -= step;
          } else if (!reduce && !s.hover && t > s.resumeAt) {
            s.offset += dt * 0.045;
          }
        }
        const half = el.scrollWidth / 2;
        if (half > 0) s.offset = ((s.offset % half) + half) % half;
        el.style.transform = `translate3d(${-s.offset}px, 0, 0)`;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const s = state;

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    s.current.dragging = true;
    s.current.nudge = 0;
    s.current.startX = e.clientX;
    s.current.startOffset = s.current.offset;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!s.current.dragging) return;
    s.current.offset = s.current.startOffset - (e.clientX - s.current.startX);
  }

  function onPointerEnd() {
    if (!s.current.dragging) return;
    s.current.dragging = false;
    s.current.resumeAt = performance.now() + 1500;
  }

  function nudge(by: number) {
    s.current.nudge += by;
    s.current.resumeAt = performance.now() + 2500;
  }

  const arrow =
    "flex h-12 w-12 items-center justify-center rounded-full border border-plum text-plum transition hover:bg-plum hover:text-white";

  return (
    <div>
      <div
        ref={wrap}
        className="cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onMouseEnter={() => (s.current.hover = true)}
        onMouseLeave={() => (s.current.hover = false)}
      >
        <div ref={track} className="flex w-max gap-2.5 will-change-transform">
          {[0, 1].map((copy) =>
            images.map((img) => (
              <Image
                key={`${copy}-${img.n}`}
                src={img.src}
                alt={copy === 0 ? img.alt : ""}
                aria-hidden={copy === 1 ? true : undefined}
                width={img.w}
                height={img.h}
                sizes="(min-width: 640px) 780px, 510px"
                draggable={false}
                className="h-[340px] w-auto max-w-none shrink-0 object-cover sm:h-[520px]"
              />
            ))
          )}
        </div>
      </div>
      <div className="mt-7 flex items-center justify-center gap-4">
        <button type="button" aria-label="Előző képek" onClick={() => nudge(-460)} className={arrow}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.3">
            <path d="M14.5 5 8 12l6.5 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="text-sm uppercase tracking-widest text-ink/60">Húzza vagy lapozza</span>
        <button type="button" aria-label="Következő képek" onClick={() => nudge(460)} className={arrow}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.3">
            <path d="M9.5 5 16 12l-6.5 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
