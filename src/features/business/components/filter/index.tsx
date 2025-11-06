import { useSearchParams } from "wouter"
import * as Form from "@/components/filter"
import * as __Chips from "@/components/filter/chips"
import { Url } from "@/features/business/lib"

type FieldProps = {
  label: string
  param: Url.Filter.Name
  select: "single" | "multiple"
  values: readonly string[]
  subfield?: boolean
}

export function Field({ label, param, select, values, subfield }: FieldProps) {
  const [params, setParams] = useSearchParams()

  if (values.length === 0) {
    return null
  }

  return (
    <Form.Field.Root name={label} subfield={subfield}>
      <Form.Field.Header.Root>
        <Form.Field.Header.Title>{label}</Form.Field.Header.Title>
        <Form.Field.Header.Clear
          handleClick={() => {
            const next = Url.Filter.clear(params, param)
            setParams(next, { replace: true })
          }}
        />
      </Form.Field.Header.Root>

      <Form.Field.Group
        value={params.getAll(param)}
        onValueChange={(selected) => {
          const value = select === "multiple" ? selected : selected.slice(-1)
          const next = Url.Filter.set(params, param, value)
          setParams(next, { replace: true })
        }}
      >
        {values.map((item) => {
          return <Form.Field.Option key={item} value={item} />
        })}
      </Form.Field.Group>
    </Form.Field.Root>
  )
}

type ChipsProps = {
  chips: readonly (readonly [string, string])[]
}

export function Chips({ chips }: ChipsProps) {
  if (0 === chips.length) {
    return null
  }

  return (
    <__Chips.Root>
      {chips.map(([name, value]) => {
        return (
          <__Chips.Chip key={`${name}:${value}`} name={name} value={value} />
        )
      })}
    </__Chips.Root>
  )
}
