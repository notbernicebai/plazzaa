import {
  BadgeCheck as IconBadgeCheck,
  Banknote as IconBanknote,
  BookMarked as IconBookMarked,
  CreditCard as IconCreditCard,
  EyeClosed as IconEyeClosed,
  Globe as IconGlobe,
  Handshake as IconHandshake,
  BedDouble as IconBedDouble,
  type LucideIcon,
  Martini as IconMartini,
  RockingChair as IconRockingChair,
  Music as IconMusic,
  PiggyBank as IconPiggyBank,
  Pizza as IconPizza,
  PlaneTakeoff as IconPlaneTakeoff,
  Smartphone as IconSmartphone,
  Snowflake as IconSnowflake,
  SquareParking as IconSquareParking,
  ThumbsUp as IconThumbsUp,
  Toilet as IconToilet,
  TreePalm as IconTreePalm,
  TrendingUp as IconTrendingUp,
  Truck as IconTruck,
  Tv as IconTv,
  Users as IconUsers,
  Soup as IconSoup,
  Heart as IconHeart,
  MicVocal as IconMicVocal,
} from "lucide-react";

type Mapping = Readonly<
  Record<string, LucideIcon | undefined> & { fallback: LucideIcon }
>;

export const THEMES: Mapping = {
  "Budget Friendly": IconPiggyBank,
  "Most Popular": IconThumbsUp,
  "Deals and Discounts": IconHandshake,
  "Best for Groups": IconUsers,
  "Plazzaa Picks": IconBadgeCheck,
  Trending: IconTrendingUp,
  fallback: IconBadgeCheck,
  Afrobeats: IconMusic,
  "International Cuisine": IconSoup,
  "Date Night": IconHeart,
  "Live Music": IconMicVocal,
};

export const CATEGORIES: Mapping = {
  Food: IconPizza,
  Activities: IconTreePalm,
  Nightlife: IconMartini,
  Beauty: IconEyeClosed,
  Travel: IconPlaneTakeoff,
  Stays: IconBedDouble,
  fallback: IconGlobe,
};

export const PAYMENT_OPTIONS: Mapping = {
  CARD: IconCreditCard,
  CASH: IconBanknote,
  MOBILE: IconSmartphone,
  TRANSFER: IconPiggyBank,
  fallback: IconBadgeCheck,
};

export const AMENITIES: Mapping = {
  "Air Conditioning": IconSnowflake,
  "Live Music": IconMusic,
  "Outdoor Seating": IconRockingChair,
  Televisions: IconTv,
  Reservations: IconBookMarked,
  Parking: IconSquareParking,
  Restrooms: IconToilet,
  Delivery: IconTruck,
  fallback: IconBadgeCheck,
};
