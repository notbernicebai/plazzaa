import { LucideIcon } from "lucide-react";

export type IconMap = Readonly<
  Record<string, LucideIcon | undefined> & { fallback: LucideIcon }
>;
