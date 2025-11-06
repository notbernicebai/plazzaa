import { useEffect } from "react";

export function BasePage({ children }: { children: React.ReactNode }) {
  useEffect(() => scrollTo(0, 0), []);

  return (
    <section className="flex flex-col relative min-h-svh pb-16">
      {children}{" "}
    </section>
  );
}
