import * as React from "react"
import * as DayPicker from "@daypicker/react"
import * as Lucide from "lucide-react"
import { Question } from "@/features/planner/components/question"
import { Next } from "@/features/planner/components/next"
import { Pagination } from "@/features/planner/components/pagination"
import { Skip } from "@/features/planner/components/skip"

export function DateTime({
  defaultSelected,
  handleSubmit,
}: {
  defaultSelected?: string
  handleSubmit: (selected?: string) => void
}) {
  const [selected, setSelected] = React.useState<Date | undefined>(() => {
    if (!defaultSelected) return undefined
    const [y, m, d] = defaultSelected.split("-").map(Number)
    return new Date(y, m - 1, d)
  })

  const defaultStyles = DayPicker.getDefaultClassNames()

  function formatDate(d: Date): string {
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, "0")
    const day = String(d.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`
  }

  return (
    <>
      <div className="px-6">
        <Question
          title="When is your plan?"
          subtitle="Pick a date (optional)"
        />
      </div>

      <div className="h-6" />

      <div className="px-6 ">
        <DayPicker.DayPicker
          mode="single"
          disabled={{ before: new Date() }}
          onDayClick={(date) => {
            if (
              selected &&
              date &&
              selected.toDateString() === date.toDateString()
            ) {
              setSelected(undefined)
            } else {
              setSelected(date)
            }
          }}
          selected={selected}
          fixedWeeks={false}
          startMonth={new Date()}
          navLayout="around"
          classNames={{
            caption_label: `${defaultStyles.caption_label} font-semibold tracking-tight text-neutral-800 px-2 text-sm`,
            months: `${defaultStyles.months} w-full max-w-none!`,
            month: `${defaultStyles.month} w-full max-w-none!`,
            month_grid: `${defaultStyles.month_grid} w-full max-w-none! mt-4`,
            weeks: `${defaultStyles.weeks} w-full max-w-none! flex flex-col`,
            week: `${defaultStyles.week} w-full max-w-none! grid grid-cols-7`,
            weekdays: `${defaultStyles.weekdays} w-full max-w-none! grid grid-cols-7`,
          }}
          components={{
            PreviousMonthButton: (props) => (
              <button {...props}>
                <Lucide.ChevronLeft className="size-6 stroke-neutral-600 fill-none" />
              </button>
            ),
            NextMonthButton: (props) => (
              <button {...props}>
                <Lucide.ChevronRight className="size-6 stroke-neutral-600 fill-none" />
              </button>
            ),
            Day: (props) => (
              <td {...props} className="aspect-square text-center"></td>
            ),
            DayButton: (props) => {
              if (props.modifiers.disabled) {
                return (
                  <button
                    {...props}
                    className="size-4/5 font-normal text-neutral-400 rounded-full text-xs aspect-square ml-auto outline-2 outline-transparent"
                  />
                )
              }

              if (props.modifiers.selected) {
                return (
                  <button
                    {...props}
                    className="size-4/5 font-medium text-neutral-900 rounded-sm text-xs ml-auto aspect-square bg-neutral-200"
                  />
                )
              }

              if (props.modifiers.today) {
                return (
                  <button
                    {...props}
                    className="size-4/5 aspect-square underline font-medium text-neutral-800 rounded-full text-xs ml-auto outline-2 outline-transparent"
                  />
                )
              }

              return (
                <button
                  {...props}
                  className="size-4/5 aspect-square font-medium text-neutral-800 text-xs ml-auto outline-2 outline-transparent"
                />
              )
            },
          }}
        />
      </div>

      <div className="grow" />

      <div className="px-6 h-14 bg-neutral-50 sticky bottom-0 w-full border-t border-neutral-200 flex flex-row justify-between items-center">
        <Pagination page={8} total={8} />

        {selected !== undefined ? (
          <Next
            handleClick={() => {
              handleSubmit(selected ? formatDate(selected) : undefined)
            }}
          />
        ) : (
          <Skip
            handleClick={() => {
              handleSubmit(undefined)
            }}
          />
        )}
      </div>
    </>
  )
}
