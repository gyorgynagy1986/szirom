import { site } from "@/lib/site";

// Beágyazott Google Térkép. Azonnal betöltődik (görgetéskor, lazy módban),
// ezt az adatkezelési tájékoztató 5. pontja is így írja le.
export function MapEmbed() {
  return (
    <iframe
      title="A Szirom Apartman helye a térképen"
      src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=15&hl=hu&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className="block h-[380px] w-full border-0 sm:h-[460px]"
    />
  );
}
