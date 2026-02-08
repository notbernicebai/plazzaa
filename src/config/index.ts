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

export const RECOMMENDATION_MAPPINGS = {
  brunch_or_cafes: [
    "Budget Friendly",
    "Chill And Casual",
    "Diverse Cuisine",
    "Instagram Worthy",
    "Scenic Views",
    "Local Favourites",
    "Hidden Gems",
  ],
  wellness: [
    "Self-Care",
    "Boujee",
    "Hidden Gems",
    "Chill And Casual",
    "Scenic Views",
  ],
  nightlife_and_bars: [
    "Afrobeats",
    "Girls Night Out",
    "Singles and Mingling",
    "Celebration",
    "Live Music",
    "Boujee",
    "Arts and Culture",
  ],
  fitness_and_gyms: ["Sports and Football", "Outdoor Adventure", "Self-Care"],
  dining_out: [
    "Diverse Cuisine",
    "International Cuisine",
    "Local Favourites",
    "Boujee",
    "Budget Friendly",
    "Scenic Views",
    "Hidden Gems",
  ],
  movies_or_shows: ["Date Night", "Family Fun", "Movies"],
  studying_or_working_remotely: [
    "Remote Work",
    "Chill and Casual",
    "Cafés",
    "Instagram Worthy",
  ],
  romantic_dates: [
    "Date Night",
    "Boujee",
    "Hidden Gems",
    "Scenic Views",
    "Celebration",
  ],

  group_hangouts: [
    "Family Fun",
    "Chill and Casual",
    "Celebration",
    "Girls Night Out",
  ],
  events_or_concerts: [
    "Afrobeats",
    "Arts and Culture",
    "Celebration",
    "Live Music",
    "Local Favourites",
  ],
} as const

export const WEEKDAYS = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
]
