import zod from "zod/v3";

const regex = /^T(?<hrs>\d\d):(?<min>\d\d):(?<sec>\d\d)Z$/;

function convert(time: string): Date {
  const match = time.match(regex);

  if (match?.groups === undefined) {
    throw new Error(`invalid time format: ${time}`);
  }

  const { hrs, min, sec } = match.groups;

  const h = parseInt(hrs);
  const m = parseInt(min);
  const s = parseInt(sec);

  const date = new Date();
  date.setHours(h, m, s);

  return date;
}

const OperatingTime = zod
  .string()
  .refine((date) => regex.test(date))
  .transform(convert);

const OperatingWindow = zod.object({
  closes: OperatingTime,
  opens: OperatingTime,
});

export const Business = zod.object({
  amenities: zod.object({ name: zod.string() }).array(),
  businessCategory: zod.string().array(),
  businessSubCategory: zod.string().array(),
  city: zod.string(),
  description: zod.string(),
  id: zod.string().uuid(),
  name: zod.string(),
  paymentOptions: zod.string().array(),
  street: zod.string(),
  telephone: zod.string(),
  themes: zod.object({ id: zod.string().uuid(), name: zod.string() }).array(),
  town: zod.string(),
  logo: zod
    .object({
      contentUrl: zod.object({ url: zod.string().nullish() }).nullish(),
    })
    .nullish()
    .transform((v) => v?.contentUrl?.url ?? "/images/missing.jpg"),
  openingHours: zod.tuple([
    OperatingWindow.extend({
      dayOfWeek: zod.literal("MONDAY"),
    }),
    OperatingWindow.extend({
      dayOfWeek: zod.literal("TUESDAY"),
    }),
    OperatingWindow.extend({
      dayOfWeek: zod.literal("WEDNESDAY"),
    }),
    OperatingWindow.extend({
      dayOfWeek: zod.literal("THURSDAY"),
    }),
    OperatingWindow.extend({
      dayOfWeek: zod.literal("FRIDAY"),
    }),
    OperatingWindow.extend({
      dayOfWeek: zod.literal("SATURDAY"),
    }),
    OperatingWindow.extend({
      dayOfWeek: zod.literal("SUNDAY"),
    }),
  ]),
});
