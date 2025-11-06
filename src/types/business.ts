import { DailySchedule } from "./schedule";

export type Business = Readonly<{
  amenities: Readonly<Record<"name", string>[]>;
  businessCategory: readonly string[];
  businessSubCategory: readonly string[];
  city: string;
  description: string;
  id: string;
  name: string;
  paymentOptions: readonly string[];
  street: string;
  telephone: string;
  themes: Readonly<Record<"id" | "name", string>[]>;
  town: string;
  logo: string;
  openingHours: readonly [
    DailySchedule<"MONDAY">,
    DailySchedule<"TUESDAY">,
    DailySchedule<"WEDNESDAY">,
    DailySchedule<"THURSDAY">,
    DailySchedule<"FRIDAY">,
    DailySchedule<"SATURDAY">,
    DailySchedule<"SUNDAY">,
  ];
}>;
