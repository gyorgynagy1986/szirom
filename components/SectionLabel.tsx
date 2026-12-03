export function SectionLabel({
  children,
  light = false,
  center = false,
}: {
  children: React.ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  const line = light ? "bg-white/70" : "bg-accent";
  return (
    <p
      className={`mt-5 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.08em] ${
        light ? "text-white" : "text-accent"
      } ${center ? "justify-center" : ""}`}
    >
      <span className={`h-px w-16 ${line}`} />
      {children}
      <span className={`h-px w-16 ${line}`} />
    </p>
  );
}
