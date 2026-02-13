import { cva, type VariantProps } from "class-variance-authority"
import { tw } from "@/utils/tailwind"

const base = tw`capitalize w-min flex flex-row items-center justify-between gap-1 border-1 whitespace-nowrap`

const xxs = tw`px-1 py-0.5 text-xs rounded-md`
const xs = tw`px-2 py-1 text-xs rounded-md`
const sm = tw`px-3 py-1.5 text-sm rounded-lg`
const md = tw`px-4 py-2 text-md rounded-lg`

const blue = tw``

const green = tw``
const neutral = tw``
const red = tw``
const plain = tw``

const secondary = tw``
const clear = tw``

const dark = tw``
const light = tw``

const variants = {
  color: { neutral, secondary, blue, green, plain, red, clear },
  fill: { dark, light },
  size: { xxs, xs, sm, md },
} as const

const compoundVariants = [
  {
    color: "clear",
    fill: "dark",
    className: tw`bg-black text-white`,
  } as const,
  {
    color: "clear",
    fill: "light",
    className: tw`text-black`,
  } as const,
  {
    color: "plain",
    fill: "dark",
    className: tw`bg-black text-white`,
  } as const,
  {
    color: "plain",
    fill: "light",
    className: tw`border-neutral-100 bg-white text-neutral-500`,
  } as const,
  {
    color: "neutral",
    fill: "dark",
    className: tw`bg-neutral-700 text-neutral-50`,
  } as const,
  {
    color: "neutral",
    fill: "light",
    className: tw`border-neutral-100 bg-neutral-50 text-neutral-400`,
  } as const,

  {
    color: "secondary",
    fill: "dark",

    className: tw`border-secondary bg-secondary text-black`,
  } as const,
  {
    color: "secondary",
    fill: "light",
    className: tw`border-secondary bg-secondary/5 text-secondary`,
  } as const,
  {
    color: "blue",
    fill: "dark",
    className: tw`bg-blue-500 text-white`,
  } as const,

  {
    color: "blue",
    fill: "light",
    className: tw`border-blue-100 bg-blue-50 text-blue-500`,
  } as const,
  {
    color: "green",
    fill: "dark",
    className: tw`bg-green-500 text-white`,
  } as const,
  {
    color: "green",
    fill: "light",
    className: tw`bg-green-100 text-green-500`,
  } as const,
  {
    color: "red",
    fill: "dark",
    className: tw`bg-red-600 text-white`,
  } as const,
  {
    color: "red",
    fill: "light",
    className: tw`bg-red-100 text-red-600`,
  } as const,
]

const cn = cva(base, { variants, compoundVariants })

type RemoveNullish<T> = {
  [K in keyof T]: NonNullable<T[K]>
}

type Variants = Required<VariantProps<typeof cn>>

type Props = React.PropsWithChildren<RemoveNullish<Variants>>

export function Chip({ children, size, color, fill }: Props) {
  return <div className={cn({ size, color, fill })}>{children}</div>
}
