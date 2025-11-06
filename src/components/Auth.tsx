import { useLoginStatus } from "../stores/auth";

export function Authenticated({ children }: { children: React.ReactNode }) {
  const authenticated = useLoginStatus() === "success";
  return authenticated && <>{children}</>;
}

export function Unauthenticated({ children }: { children: React.ReactNode }) {
  const authenticated = useLoginStatus() === "success";
  return authenticated || <>{children}</>;
}
