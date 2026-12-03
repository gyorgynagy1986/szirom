import Image from "next/image";

// A logó világos (krém) színű, átlátszó háttérrel: sötét háttérre való.
// A public/logo-szirom.png a public/logo.png szorosra vágott, kisebb változata.
export function Logo({ className = "h-11" }: { className?: string }) {
  return (
    <Image
      src="/logo-szirom.png"
      alt="Szirom Apartman"
      width={720}
      height={174}
      sizes="260px"
      className={`w-auto ${className}`}
    />
  );
}
