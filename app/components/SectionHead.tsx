import type { ReactNode } from "react";

export default function SectionHead({
  tag,
  children,
  sub,
}: {
  tag: string;
  children: ReactNode;
  sub?: string;
}) {
  return (
    <header className="text-center">
      <p className="label">{tag}</p>
      <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl md:text-[40px]">
        {children}
      </h2>
      {sub && <p className="label mt-2">{sub}</p>}
    </header>
  );
}
