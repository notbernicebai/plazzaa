import { Checkbox } from "@base-ui-components/react/checkbox"
import { CheckboxGroup } from "@base-ui-components/react/checkbox-group"
import { Field } from "@base-ui-components/react/field"
import { Fieldset } from "@base-ui-components/react/fieldset"

type RootProps = { name: string }
export function Root({ children, name }: React.PropsWithChildren<RootProps>) {
  return (
    <Field.Root name={name}>
      <Fieldset.Root>
        <div className="flex flex-row gap-2">{children}</div>
      </Fieldset.Root>
    </Field.Root>
  )
}

export function Content({ children }: React.PropsWithChildren<{}>) {
  return <div className="export flex flex-col gap-4">{children}</div>
}

export function Index({ index }: { index: number }) {
  return (
    <div className="export font-sora font-semibold text-base text-neutral-600">
      {index}.
    </div>
  )
}

type PromptProps = {}
export function Prompt({ children }: React.PropsWithChildren<PromptProps>) {
  return <Fieldset.Legend>{children}</Fieldset.Legend>
}

type ChoicesProps =
  | {
      value: string | undefined
      onValueChange: (value: string | undefined) => void
      ref?: React.Ref<HTMLDivElement>
      multiple?: false
    }
  | {
      value: string[]
      onValueChange: (value: string[]) => void
      ref?: React.Ref<HTMLDivElement>
      multiple: true
    }

export function Choices({
  children,
  value,
  onValueChange,
  ref,
  multiple,
}: React.PropsWithChildren<ChoicesProps>) {
  return (
    <CheckboxGroup
      ref={ref}
      value={multiple ? value : value ? [value] : []}
      onValueChange={(value) => {
        multiple ? onValueChange(value) : onValueChange(value.at(-1))
      }}
    >
      <div className="flex flex-row gap-2 flex-wrap">{children}</div>
    </CheckboxGroup>
  )
}

type Choice = { value: string }
export function Choice({ children, value }: React.PropsWithChildren<Choice>) {
  return (
    <Field.Label>
      <Checkbox.Root className="group" value={value}>
        {children}
      </Checkbox.Root>
    </Field.Label>
  )
}
