import { analytics } from "@/api/analytics"
import type { PropsWithChildren } from "react"
import * as Wouter from "wouter"

import * as Field from "./field"
export * as Field from "./field"
export * as Header from "./header"
export * as Skeleton from "./skeleton"

type FormProps = {} & React.ComponentProps<"form">
export function Form({ children, ...props }: PropsWithChildren<FormProps>) {
  return (
    <form className="p-6 flex flex-col gap-8" {...props}>
      {children}
    </form>
  )
}

type ResetProps = { href: string }
export function Reset({ href }: ResetProps) {
  const trackFilterReset = () => {
    analytics.trackEvent("Filter Reset")
  }

  return (
    <Wouter.Link
      href={href}
      replace={true}
      onClick={trackFilterReset}
      className="text-center font-sora font-medium text-sm text-red-500 bg-red-100 p-3 rounded-xl"
    >
      Reset
    </Wouter.Link>
  )
}

type FieldProps<T extends string> = {
  label: string
  param: T
  select: "single" | "multiple"
  values: readonly string[]
  subfield?: boolean
}

export function FieldWrapped<T extends string>({
  label,
  param,
  select,
  values,
  subfield,
}: FieldProps<T>) {
  const [params, setParams] = Wouter.useSearchParams()

  if (values.length === 0) {
    return null
  }

  return (
    <Field.Root name={label} subfield={subfield}>
      <Field.Header.Root>
        <Field.Header.Title>{label}</Field.Header.Title>
        <Field.Header.Clear
          handleClick={() => {
            const next = new URLSearchParams(params)
            next.delete(param)
            setParams(next, { replace: true })
          }}
        />
      </Field.Header.Root>

      <Field.Group
        value={params.getAll(param)}
        onValueChange={(selected) => {
          const value = select === "multiple" ? selected : selected.slice(-1)
          const clone = new URLSearchParams(params)
          clone.delete(param)
          value.forEach((item) => clone.append(param, item))
          setParams(clone, { replace: true })
        }}
      >
        {values.map((item) => {
          return <Field.Option key={item} value={item} />
        })}
      </Field.Group>
    </Field.Root>
  )
}
