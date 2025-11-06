import { WeeklySchedule } from "../../types/schedule";

export function OpeningHours({
  weeklySchedule,
}: { weeklySchedule: WeeklySchedule }) {
  return (
    <section>
      <div className="flex gap-4 items-center justify-between">
        <OpenOrClosed weeklySchedule={weeklySchedule} />
        <div className="flex gap-2">
          <h2 className="font-medium capitalize text-xs">opening hours</h2>
          <TodaySchedule weeklySchedule={weeklySchedule} />
        </div>
      </div>
    </section>
  );
}

export function OpenOrClosed({
  weeklySchedule,
}: { weeklySchedule: WeeklySchedule }) {
  const now = new Date();
  const { opens, closes } = weeklySchedule[new Date().getDay()];

  if (opens <= now && now < closes) {
    return (
      <div className={"text-xs capitalize font-semibold text-green-600"}>
        open
      </div>
    );
  }

  return (
    <div className={"text-xs capitalize font-semibold text-red-600"}>
      closed
    </div>
  );
}

export function TodaySchedule({
  weeklySchedule,
}: { weeklySchedule: WeeklySchedule }) {
  const { opens, closes } = weeklySchedule[new Date().getDay()];

  return (
    <div className="text-xs text-gray-500 font-medium">
      {format(opens)} - {format(closes)}
    </div>
  );
}

function format(date: Date) {
  const formatter = new Intl.DateTimeFormat("en-us", {
    hour: "numeric",
    hour12: true,
  });

  return formatter.format(date).replace(" ", "").toLowerCase();
}
