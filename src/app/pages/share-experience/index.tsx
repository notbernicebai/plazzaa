import * as Lucide from "lucide-react"
import * as React from "react"
import * as DayPicker from "react-day-picker"

import * as RemoteData from "@/lib/remote-data"
import { Page } from "@/components/page"
import type { Business as BusinessT } from "@/types/business"

import { useBusinesses } from "@/features/business/stores"
import { ICONS } from "@/config"
import { isOpen } from "@/utils/business"
import { Popover } from "@base-ui/react/popover"
import { Dialog } from "@base-ui/react/dialog"
import { SelectBusiness } from "@/components/_pages/review"
import { ScrollArea } from "@base-ui/react/scroll-area"

export default function Root() {
  const businesses = useBusinesses()

  const [business, setBusiness] = React.useState<null | BusinessT>(null)

  return RemoteData.fold3Unsafe(businesses, {
    onNone: () => (
      <div className="h-svh flex items-center justify-center text-sm font-medium text-neutral-800">
        loading
      </div>
    ),
    onSuccess: (businesses) => {
      const business = businesses.find((b) => b.name.includes("Shiro"))!

      return (
        <Page>
          <div className="p-6 flex flex-col gap-12">
            <WhereDidYouGo />
            <WhatWasTheOccasion />
            <HowLargeWasTheGroup />
            <WhenDidYouGo />
            <RateYourExperience />
            <WhatStoodOut />
            <WhatWouldYouImprove />
            <AdditionalComments />
            <div className="bg-neutral-900 my-4 py-3 px-3 rounded-s-full rounded-e-full flex flex-row gap-1 items-center border border-neutral-800 justify-center">
              <span className="text-base text-white font-bold whitespace-nowrap">
                Continue
              </span>
            </div>
          </div>
        </Page>
      )
    },
  })
}

function WhereDidYouGo({}: {}) {
  const [business, setBusiness] = React.useState<BusinessT | undefined>()

  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [addDialogOpen, setAddDialogOpen] = React.useState(false)

  return (
    <div className="">
      <h3 className="text-neutral-800 text-lg font-bold mb-4">
        Where did you go?
      </h3>

      {business === undefined && (
        <button
          onClick={() => setDialogOpen(true)}
          className="w-full h-40 bg-neutral-50 rounded-lg flex flex-col gap-1 items-center justify-center"
        >
          <Lucide.Plus className="text-neutral-800" />
          <span className="text-sm text-neutral-800 font-medium">
            Select the business
          </span>
        </button>
      )}

      {business !== undefined && (
        <Card business={business} handleChange={() => setDialogOpen(true)} />
      )}

      <Dialog.Root open={dialogOpen}>
        <Dialog.Portal className="h-dvh inset-0 fixed bg-white">
          <Dialog.Popup className="fixed h-full w-full">
            <SelectBusiness
              handleClose={() => setDialogOpen(false)}
              handleCreate={() => {
                setDialogOpen(false)
                setAddDialogOpen(true)
              }}
              handleSelect={(selected) => {
                setBusiness(selected)
                setDialogOpen(false)
              }}
            />
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>

      <Dialog.Root open={addDialogOpen}>
        <Dialog.Portal className="h-dvh inset-0 fixed bg-white">
          <Dialog.Popup className="fixed h-full w-full">
            <div className="p-6">
              <div className="flex flex-row justify-between items-center">
                <Dialog.Title>
                  <span className="text-neutral-800 text-2xl font-bold mb-2 tracking-tight">
                    Add a business
                  </span>
                </Dialog.Title>

                <button className="p-1" onClick={() => setAddDialogOpen(false)}>
                  <Lucide.X className="stroke-neutral-800 size-6" />
                </button>
              </div>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}

function Card({
  business,
  handleChange,
}: {
  business: BusinessT
  handleChange: () => void
}) {
  const Icon = ICONS[business.category] ?? ICONS["default"]
  const formatRating = new Intl.NumberFormat("en-NG", {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
  })

  return (
    <article className="rounded-lg border h-40 border-neutral-200 p-2 grid grid-cols-[35fr_65fr] overflow-hidden gap-1">
      <div className="shrink-0 relative bg-neutral-50 rounded-lg overflow-hidden">
        <img
          alt={`${business.name}`}
          src={business.logo}
          className="size-full object-center object-cover absolute top-0 left-0"
        />
      </div>

      <div className="flex flex-col p-2">
        <h3 className="text-lg text-neutral-800 font-bold my-1 leading-tight">
          {business.name}
        </h3>

        <div className="flex flex-row items-center gap-1 mb-2">
          <div className="flex gap-0.5 items-center">
            <Icon className="shrink-0 size-3 stroke-neutral-700" />
            <p className="leading-none text-xs font-medium text-neutral-700">
              {business.category}
            </p>
          </div>

          <Lucide.CircleSmall className="size-2 stroke-neutral-700 fill-neutral-700" />

          <div className="flex gap-0.5 items-center">
            <Lucide.MapPinned className="shrink-0 size-3 stroke-neutral-700" />
            <p className="leading-none text-xs font-medium text-neutral-700 whitespace-nowrap">
              {business.town}
            </p>
          </div>
        </div>

        <div className="flex gap-1 justify-start items-center">
          <div className="flex gap-1 items-center">
            <p className="leading-none text-xs font-semibold text-neutral-800">
              {formatRating.format(business.rating)}
            </p>

            <ul className="flex flex-row gap-0.5">
              <li>
                <Lucide.Star className="size-3 stroke-neutral-800 fill-neutral-800" />
              </li>
              <li>
                <Lucide.Star className="size-3 stroke-neutral-800 fill-neutral-800" />
              </li>
              <li>
                <Lucide.Star className="size-3 stroke-neutral-800 fill-neutral-800" />
              </li>
              <li>
                <Lucide.Star className="size-3 stroke-neutral-800 fill-white" />
              </li>
              <li>
                <Lucide.Star className="size-3 stroke-neutral-800 fill-white" />
              </li>
            </ul>
          </div>
        </div>

        <div className="grow" />

        <button
          onClick={handleChange}
          className="bg-neutral-900 w-min py-1.5 px-3 rounded-s-full rounded-e-full flex flex-row gap-1 items-center border border-neutral-900 justify-center"
        >
          <Lucide.Edit className="size-3 stroke-white" />
          <span className="text-xs text-white font-semibold whitespace-nowrap leading-none">
            Edit
          </span>
        </button>
      </div>
    </article>
  )
}

function WhatWasTheOccasion() {
  const options = [
    { value: "Casual" },
    { value: "Celebration" },
    { value: "Group hangout" },
    { value: "Date night" },
    { value: "Business" },
    { value: "Family time" },
  ]

  return (
    <div className="">
      <h3 className="text-neutral-800 text-lg font-bold mb-4">
        What was the occasion?
      </h3>

      <ul className="flex flex-row flex-wrap gap-x-1 gap-y-2">
        {options.map((option) => {
          return (
            <li key={option.value}>
              <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-500">
                <span className="text-sm text-neutral-800 font-normal">
                  {option.value}
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function HowLargeWasTheGroup() {
  const options = [{ title: "Small" }, { title: "Medium" }, { title: "Large" }]

  return (
    <div className="">
      <h3 className="text-neutral-800 text-lg font-bold mb-4">
        How large was the group?
      </h3>

      <ul className="gap-2 grid grid-cols-3">
        {options.map((option) => {
          return (
            <li key={option.title}>
              <div className="px-6 py-2 bg-white rounded-s-full rounded-e-full flex flex-col gap-1 items-center justify-start border border-neutral-500">
                <span className="leading-none text-sm text-neutral-800 font-medium">
                  {option.title}
                </span>
                <span className="text-xs text-neutral-800 font-medium">
                  1 &mdash; 4
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function WhenDidYouGo() {
  const [date, setDate] = React.useState<undefined | Date>()
  const defaultStyles = DayPicker.getDefaultClassNames()
  const formatter = new Intl.DateTimeFormat("en-NG", {
    dateStyle: "short",
  })

  return (
    <div className="">
      <h3 className="text-neutral-800 text-lg font-bold mb-4">
        When did you go?
      </h3>

      <Popover.Root>
        <Popover.Trigger className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-700 w-min">
          <span className="text-sm text-neutral-800 font-medium whitespace-nowrap leading-none">
            {date === undefined ? "Pick a date" : formatter.format(date)}
          </span>

          <Lucide.ChevronDown className="stroke-neutral-600 size-5" />
        </Popover.Trigger>

        <Popover.Portal>
          <Popover.Positioner sideOffset={8} align="start">
            <Popover.Popup className="bg-white border border-neutral-800 rounded-xl px-4 py-2 w-72 shadow-lg">
              <DayPicker.DayPicker
                mode="single"
                disabled={{ after: new Date() }}
                onDayClick={(selected) => {
                  if (selected === undefined) return
                  setDate(selected)
                }}
                selected={date}
                month={date}
                onMonthChange={(date) => {
                  setDate(date)
                }}
                fixedWeeks={false}
                endMonth={new Date()}
                navLayout="after"
                classNames={{
                  caption_label: `${defaultStyles.caption_label} font-semibold text-neutral-800 px-2 text-base`,
                  months: `${defaultStyles.months} w-full max-w-none!`,
                  month: `${defaultStyles.month} w-full max-w-none! text-sm`,
                  month_grid: `${defaultStyles.month_grid} w-full max-w-none!`,
                  weeks: `${defaultStyles.weeks} w-full max-w-none! flex flex-col`,
                  week: `${defaultStyles.week} w-full max-w-none! grid grid-cols-7`,
                  weekdays: `${defaultStyles.weekdays} w-full max-w-none! grid grid-cols-7`,
                }}
                components={{
                  PreviousMonthButton: (props) => {
                    return (
                      <button {...props}>
                        <Lucide.ChevronLeft className="size-5 stroke-neutral-600 fill-none" />
                      </button>
                    )
                  },
                  NextMonthButton: (props) => {
                    return (
                      <button {...props}>
                        <Lucide.ChevronRight className="size-5 stroke-neutral-600 fill-none" />
                      </button>
                    )
                  },
                  Day: (props) => {
                    return (
                      <td {...props} className="text-center aspect-square"></td>
                    )
                  },
                  DayButton: (props) => {
                    if (props.modifiers.disabled) {
                      return (
                        <button
                          {...props}
                          className="font-medium text-neutral-200  rounded-full text-sm w-full h-full flex justify-center items-center"
                        />
                      )
                    }

                    if (props.modifiers.selected) {
                      return (
                        <Popover.Close
                          {...props}
                          className="font-semibold text-primary rounded-full text-sm w-full h-full flex justify-center items-center"
                        />
                      )
                    }

                    if (props.modifiers.today) {
                      return (
                        <Popover.Close
                          {...props}
                          className="underline font-semibold text-neutral-700 text-sm  w-full h-full flex justify-center items-center"
                        />
                      )
                    }

                    return (
                      <Popover.Close
                        {...props}
                        className="font-medium text-neutral-700 text-sm w-full h-full flex justify-center items-center"
                      />
                    )
                  },
                }}
              />
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  )
}

function RateYourExperience() {
  const options = [{ value: "Yes" }, { value: "No" }]

  return (
    <div className="">
      <h3 className="text-neutral-800 text-lg font-bold mb-4">
        Rate your experience
      </h3>

      <div className="flex flex-row items-center justify-between gap-2">
        <ul className="flex flex-row gap-0.5">
          <li>
            <Lucide.Star className="size-6 stroke-neutral-800 fill-neutral-800" />
          </li>
          <li>
            <Lucide.Star className="size-6 stroke-neutral-800 fill-neutral-800" />
          </li>
          <li>
            <Lucide.Star className="size-6 stroke-neutral-800 fill-neutral-800" />
          </li>
          <li>
            <Lucide.Star className="size-6 stroke-neutral-800 fill-white" />
          </li>
          <li>
            <Lucide.Star className="size-6 stroke-neutral-800 fill-white" />
          </li>
        </ul>

        <p className="text-neutral-800 text-base font-medium underline">
          Average
        </p>
      </div>
    </div>
  )
}

function WhatStoodOut() {
  const options = [
    { slug: "food", value: "Good Food" },
    { slug: "vibe", value: "Cool Vibe" },
    { slug: "energy", value: "Fun Energy" },
    { slug: "clean", value: "Super Clean" },
    { slug: "access", value: "Easy Access" },
    { slug: "value", value: "Great Value" },
    { slug: "service", value: "Excellent Service" },
  ]

  return (
    <div className="">
      <h3 className="text-neutral-800 text-lg font-bold mb-4">
        What stood out?
      </h3>

      <ul className="flex flex-row flex-wrap gap-x-1 gap-y-2">
        {options.map((option) => {
          return (
            <li key={option.value}>
              <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-700">
                <span className="text-sm text-neutral-800 font-medium">
                  {option.value}
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function WhatWouldYouImprove() {
  const options = [
    { slug: "food", value: "Food" },
    { slug: "service", value: "Service" },
    { slug: "noise", value: "Too Noisy" },
    { slug: "wait", value: "Long Wait" },
    { slug: "price", value: "Too Pricey" },
    { slug: "clean", value: "Cleanliness" },
    { slug: "facilities", value: "Facilities" },
  ]

  return (
    <div className="">
      <h3 className="text-neutral-800 text-lg font-bold mb-4">
        What would you improve?
      </h3>

      <ul className="flex flex-row flex-wrap gap-x-1 gap-y-2">
        {options.map((option) => {
          return (
            <li key={option.value}>
              <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-700">
                <span className="text-sm text-neutral-800 font-medium">
                  {option.value}
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function PersonalDetails() {
  return (
    <div className="">
      <h3 className="text-neutral-800 text-lg font-bold mb-4">
        Who do we attribute this to?
      </h3>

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

          // handleDetails({ ...details, name, telephone, additional })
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
          name="comments"
          id="comments"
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

function AdditionalComments() {
  const options = [
    { slug: "food", value: "Food" },
    { slug: "service", value: "Service" },
    { slug: "noise", value: "Too Noisy" },
    { slug: "wait", value: "Long Wait" },
    { slug: "price", value: "Too Pricey" },
    { slug: "clean", value: "Cleanliness" },
    { slug: "facilities", value: "Facilities" },
  ]

  return (
    <div className="">
      <h3 className="text-neutral-800 text-lg font-bold mb-4">
        Any additional comments?
      </h3>

      <textarea
        name="comments"
        id="comments"
        placeholder="Anything else you would like to add"
        className="
          w-full 
          placeholder:font-normal placeholder:text-neutral-600 
          text-sm text-neutral-700 font-medium 
          rounded-xl h-48 py-3 px-4 
          border border-neutral-400 outline outline-transparent
          focus:border-neutral-800 focus:outline-neutral-800
        "
      />
    </div>
  )
}
