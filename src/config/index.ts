import {
  type LucideIcon,
  BedDoubleIcon,
  UtensilsCrossedIcon,
  EyeClosedIcon,
  MartiniIcon,
  MountainIcon,
  BadgeCheckIcon,
} from "lucide-react"

export const ICONS: Record<string, LucideIcon> = {
  Stays: BedDoubleIcon,
  Food: UtensilsCrossedIcon,
  Beauty: EyeClosedIcon,
  Nightlife: MartiniIcon,
  Activities: MountainIcon,
  default: BadgeCheckIcon,
}
