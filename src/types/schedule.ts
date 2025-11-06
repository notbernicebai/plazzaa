export type DayOfWeek =
  | "MONDAY"
  | "TUESDAY"
  | "WEDNESDAY"
  | "THURSDAY"
  | "FRIDAY"
  | "SATURDAY"
  | "SUNDAY";

export type OperatingWindow = Readonly<Record<"opens" | "closes", Date>>;
export type DailySchedule<D extends DayOfWeek> = Readonly<
  OperatingWindow & Record<"dayOfWeek", D>
>;
export type WeeklySchedule = readonly [
  DailySchedule<"MONDAY">,
  DailySchedule<"TUESDAY">,
  DailySchedule<"WEDNESDAY">,
  DailySchedule<"THURSDAY">,
  DailySchedule<"FRIDAY">,
  DailySchedule<"SATURDAY">,
  DailySchedule<"SUNDAY">,
];
