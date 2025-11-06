import { useEffect, ReactNode } from "react";

export function ScrollTop({ children }: { children: ReactNode }) {
  useEffect(() => scrollTo(0, 0), []);
  return <>{children}</>;
}
