import * as React from "react"
import * as Lucide from "lucide-react"
import * as DayPicker from "react-day-picker"
import { Progress } from "@base-ui/react/progress"
import mixpanel from "mixpanel-browser"

import type { BusinessT as BusinessT } from "@/types/business"
import * as Logo from "@/components/logo"

type UserResponse = Readonly<{
  slug: string
  title: string
}>

type Details = Readonly<
  Partial<{
    occasion: UserResponse
    date: UserResponse
    size: UserResponse
    name: UserResponse
    telephone: UserResponse
    additional: UserResponse
  }>
>

export function Book({ business }: { business: BusinessT }) {
  const [step, setStep] = React.useState(1)
  const [details, setDetails] = React.useState<Details>({})

  const [loading, setLoading] = React.useState(false)

  function book(details: Details): void {
    const eventName = "#BookingCompleted"
    const payload = { business, details }

    setLoading(true)

    try {
      mixpanel.track(eventName, payload, (_) => {
        console.log("[booking success]", _)
        setLoading(false)
      })
      setStep(5)
    } catch (error) {
      console.error("booking failed", error)
    }
  }

  function cancel(details: Details): void {
    const eventName = "#BookingCancelled"
    const payload = { business, details }

    setLoading(true)

    try {
      mixpanel.track(eventName, payload, (_) => setLoading(false))
      setStep(1)
      setDetails({})
    } catch (error) {
      console.error("booking failed", error)
    }
  }

  return (
    <section className="p-4 my-4" id="book">
      <div className="border border-neutral-200 rounded-xl p-6">
        {loading && (
          <div className="h-100 flex justify-center items-center">
            <Lucide.LoaderCircle className="size-6 animate-spin stroke-neutral-600" />
          </div>
        )}

        {!loading && step === 5 && (
          <>
            <h3 className="text-neutral-700 group-data-active:text-primary text-xl font-bold mb-2">
              Reservation confirmed
            </h3>

            <p className="mb-6 text-base text-neutral-600">
              You will be contacted shortly to confirm your booking and finalize
              the arrangements.
            </p>

            <button
              onClick={() => {
                cancel(details)
              }}
              className="w-full bg-white py-3 px-3 rounded-s-full rounded-e-full flex flex-row gap-1 items-center border border-neutral-700 justify-center"
            >
              <Lucide.X className="stroke-neutral-700 size-5 fill-white stroke-2" />
              <span className="text-base text-neutral-700 font-bold">
                Cancel
              </span>
            </button>
          </>
        )}

        {!loading && step < 5 && (
          <>
            <h3 className="mb-2 flex flex-row gap-4 items-center justify-start">
              <span className="text-neutral-700 group-data-active:text-primary text-xl font-bold">
                Make a reservation
              </span>
            </h3>

            <p className="mb-10 text-base text-neutral-600 ">
              Our simple booking process helps the business set the perfect
              stage for your visit.
            </p>

            <Progress.Root
              value={step}
              min={0}
              max={4}
              format={{ style: "decimal" }}
              className="flex flex-col gap-2"
            >
              <div className="grid grid-cols-3">
                <button
                  onClick={() => {
                    setStep((step) => {
                      return Math.max(1, step - 1)
                    })
                  }}
                  className="flex justify-start"
                >
                  <Lucide.MoveLeft className="size-5 stroke-neutral-500" />
                </button>

                <div className="flex justify-center">
                  <Logo.Root>
                    <Logo.Icon
                      bg="fill-primary"
                      letter="fill-white"
                      size="md"
                    />
                  </Logo.Root>
                </div>

                <div className="flex justify-end">
                  <Progress.Label className="text-sm font-semibold text-neutral-500">
                    <Progress.Value className="" /> of 4
                  </Progress.Label>
                </div>
              </div>

              <Progress.Track className="bg-neutral-100 rounded-s-full rounded-e-full h-1.5 overflow-hidden transition-all duration-300">
                <Progress.Indicator className="bg-primary" />
              </Progress.Track>
            </Progress.Root>

            <div className="h-8" />

            {step === 1 && (
              <StepOccasion
                details={details}
                handleDetails={(details) => {
                  setDetails(details)
                  setStep(2)
                }}
              />
            )}

            {step === 2 && (
              <StepDate
                details={details}
                handleDetails={(details) => {
                  setDetails(details)
                  setStep(3)
                }}
              />
            )}

            {step === 3 && (
              <StepGroupSize
                details={details}
                handleDetails={(details) => {
                  setDetails(details)
                  setStep(4)
                }}
              />
            )}

            {step === 4 && (
              <StepInfo
                details={details}
                handleDetails={(details) => {
                  setDetails(details)
                  book(details)
                }}
              />
            )}
          </>
        )}
      </div>
    </section>
  )
}

function StepOccasion({
  details,
  handleDetails,
}: {
  details: Details
  handleDetails: (details: Details) => void
}) {
  const options: readonly UserResponse[] = [
    { slug: "birthday-celebration", title: "Birthday or Celebration" },
    { slug: "romantic-evening", title: "Romantic Evening" },
    { slug: "family-activity", title: "Family Activity" },
    { slug: "casual-hangout", title: "Casual Hangout" },
  ]

  return (
    <div className="flex flex-col gap-4">
      <h4 className="text-lg font-bold text-neutral-600">
        What's the occasion?
      </h4>

      <ul className="grid grid-cols-1 gap-2">
        {options.map((option) => {
          if (details.occasion?.slug === option.slug) {
            return (
              <li key={option.slug}>
                <button
                  onClick={() => {
                    handleDetails({ ...details, occasion: option })
                  }}
                  className="
                    w-full py-3 px-6 
                    text-sm text-left text-white font-bold
                    bg-primary 
                    border border-white rounded-s-full rounded-e-full 
                    outline-2 outline-primary/25
                  "
                >
                  {option.title}
                </button>
              </li>
            )
          }

          return (
            <li key={option.slug}>
              <button
                onClick={() => {
                  handleDetails({ ...details, occasion: option })
                }}
                className="
                    w-full py-3 px-6 
                    text-sm text-left text-neutral-600 font-medium
                    bg-white 
                    border border-neutral-200 rounded-s-full rounded-e-full 
                    outline-2 outline-white
                "
              >
                {option.title}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function StepDate({
  details,
  handleDetails,
}: {
  details: Details
  handleDetails: (details: Details) => void
}) {
  const defaultStyles = DayPicker.getDefaultClassNames()
  const formatter = new Intl.DateTimeFormat("en-NG", {
    year: "numeric",
    day: "numeric",
    month: "long",
    weekday: "long",
  })

  return (
    <div className="flex flex-col gap-4">
      <h4 className="text-lg font-bold text-neutral-600">
        When are you going?
      </h4>

      <div className="mt-4">
        <DayPicker.DayPicker
          mode="single"
          disabled={{ before: new Date() }}
          onDayClick={(selected) => {
            if (selected === undefined) return

            const date = {
              slug: selected.getTime().toString(),
              title: formatter.format(selected),
            }

            handleDetails({ ...details, date })
          }}
          selected={
            details.date !== undefined
              ? new Date(parseInt(details.date.slug))
              : undefined
          }
          fixedWeeks={false}
          startMonth={new Date()}
          navLayout="around"
          classNames={{
            caption_label: `${defaultStyles.caption_label} font-bold text-primary px-2`,
            months: `${defaultStyles.months} w-full max-w-none!`,
            month: `${defaultStyles.month} w-full max-w-none!`,
            month_grid: `${defaultStyles.month_grid} w-full max-w-none! mt-4`,
            weeks: `${defaultStyles.weeks} w-full max-w-none! flex flex-col`,
            week: `${defaultStyles.week} w-full max-w-none! grid grid-cols-7`,
            weekdays: `${defaultStyles.weekdays} w-full max-w-none! grid grid-cols-7`,
          }}
          components={{
            PreviousMonthButton: (props) => {
              return (
                <button {...props}>
                  <Lucide.ChevronLeft className="size-6 stroke-neutral-600 fill-none" />
                </button>
              )
            },
            NextMonthButton: (props) => {
              return (
                <button {...props}>
                  <Lucide.ChevronRight className="size-6 stroke-neutral-600 fill-none" />
                </button>
              )
            },
            Day: (props) => {
              return <td {...props} className="text-center aspect-square"></td>
            },
            DayButton: (props) => {
              if (props.modifiers.disabled) {
                return (
                  <button
                    {...props}
                    className="font-medium text-neutral-200  rounded-full text-sm  ml-auto"
                  />
                )
              }

              if (props.modifiers.selected) {
                return (
                  <button
                    {...props}
                    className="font-semibold text-primary rounded-full text-sm  ml-auto"
                  />
                )
              }

              if (props.modifiers.today) {
                return (
                  <button
                    {...props}
                    className="underline font-semibold text-neutral-700 rounded-full text-sm  ml-auto"
                  />
                )
              }

              return (
                <button
                  {...props}
                  className="font-medium text-neutral-700 text-sm  ml-auto"
                />
              )
            },
          }}
        />
      </div>
    </div>
  )
}

function StepGroupSize({
  details,
  handleDetails,
}: {
  details: Details
  handleDetails: (details: Details) => void
}) {
  const options = [
    { slug: "small", title: "Small", range: { min: "1", max: "4" } },
    { slug: "medium", title: "Medium", range: { min: "4", max: "8" } },
    { slug: "large", title: "Large", range: { min: "8", max: "+" } },
  ]

  return (
    <div className="flex flex-col gap-4">
      <h4 className="text-lg font-bold text-neutral-600">
        How big is the group?
      </h4>

      <ul className="grid grid-cols-1 gap-2">
        {options.map((option) => {
          if (details.size?.slug === option.slug) {
            return (
              <li key={option.slug}>
                <button
                  onClick={() => {
                    handleDetails({ ...details, size: option })
                  }}
                  className="
                    flex flex-row justify-between items-center 
                    w-full py-3 px-6 
                    text-sm text-left text-white
                    bg-primary 
                    border border-white rounded-s-full rounded-e-full 
                    outline-2 outline-primary/25
                    "
                >
                  <span className="text-sm font-bold text-white">
                    {option.title}
                  </span>
                  <div className="bg-secondary text-xxs font-bold text-neutral-700 px-2 py-1 rounded-full">
                    {option.range.min} &mdash; {option.range.max}
                  </div>
                </button>
              </li>
            )
          }

          return (
            <li key={option.slug}>
              <button
                onClick={() => {
                  handleDetails({ ...details, size: option })
                }}
                className="
                    flex flex-row justify-between items-center 
                    w-full py-3 px-6 
                    text-sm text-left text-neutral-600
                    bg-white 
                    border border-neutral-200 rounded-s-full rounded-e-full 
                    outline-2 outline-white
                "
              >
                <span className="text-sm font-medium text-neutral-600">
                  {option.title}
                </span>
                <div className="text-xxs font-bold text-neutral-400 bg-neutral-100 px-2 py-1 rounded-full">
                  {option.range.min} &mdash; {option.range.max}
                </div>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function StepInfo({
  details,
  handleDetails,
}: {
  details: Details
  handleDetails: (details: Details) => void
}) {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="text-lg font-bold text-neutral-600">Share your details</h4>

      <form
        onSubmit={async (event) => {
          event.preventDefault()

          const formData = new FormData(event.currentTarget)

          const name = {
            slug: "name",
            title: formData.get("name") as string,
          }

          const telephone = {
            slug: "telephone",
            title: formData.get("telephone") as string,
          }

          const additional = {
            slug: "additional",
            title: formData.get("additional") as string,
          }

          handleDetails({ ...details, name, telephone, additional })
        }}
        className="flex flex-col gap-2"
      >
        <input
          type="text"
          name="name"
          id="name"
          autoComplete="name"
          placeholder="Name"
          required
          defaultValue={details.name?.title}
          className="
            text-sm text-neutral-700 font-medium
            border border-neutral-200 rounded-xl py-3 px-4 outline-none 
            placeholder:font-normal placeholder:text-neutral-500 
            focus:border-neutral-400 
            user-invalid:border-red-200
            focus:user-invalid:border-red-500
          "
        />

        <input
          type="tel"
          name="telephone"
          id="telephone"
          autoComplete="tel-national"
          placeholder="Telephone"
          required
          defaultValue={details.telephone?.title}
          className="
            text-sm text-neutral-700 font-medium
            border border-neutral-200 rounded-xl py-3 px-4 outline-none 
            placeholder:font-normal placeholder:text-neutral-500 
            focus:border-neutral-400 
            user-invalid:border-red-200
            focus:user-invalid:border-red-500
          "
        />

        <textarea
          name="additional"
          id="additional"
          defaultValue={details.additional?.title}
          placeholder="Anything else you would like to add"
          className="placeholder:font-normal placeholder:text-neutral-500 text-sm border border-neutral-200 rounded-xl py-3 px-4 outline-none focus:border-neutral-400 text-neutral-700 font-medium h-40"
        />

        <button
          type="submit"
          className="bg-black text-white font-bold py-3 rounded-s-full rounded-e-full mt-2"
        >
          Confirm Reservation
        </button>
      </form>
    </div>
  )
}
