import { tw } from "@/utils/tailwind"
import { cva, type VariantProps } from "class-variance-authority"

import type { PropsWithChildren } from "react"

const base = tw`whitespace-nowrap w-full flex items-center justify-center gap-1 font-sora font-normal capitalize cursor-pointer border-1 border-transparent`

const red = tw`bg-red-600 text-white`
const purple = tw`bg-primary text-white`
const yellow = tw`bg-secondary text-neutral-600`
const neutral = tw`bg-neutral-50 !border-neutral-100 text-neutral-600`
const white = tw`bg-white text-neutral-600 !border-neutral-300`
const transparent = tw`bg-transparent text-white !border-white`
const light = tw`bg-white text-neutral-400 !border-neutral-300`
const black = tw`bg-black text-white !border-black`
const lightBlue = tw`bg-primary/7 text-primary`

const xs = tw`rounded-md p-1 text-xs`
const sm = tw`rounded-md px-1.5 py-1 text-xs`
const md = tw`rounded-lg p-2 text-xs`
const lg = tw`rounded-xl p-4 text-base !gap-2`

const variants = {
  color: {
    red,
    purple,
    yellow,
    neutral,
    white,
    light,
    lightBlue,
    transparent,
    black,
  },
  size: { xs, sm, md, lg },
} as const

const badge = cva(base, { variants })

type Variants = VariantProps<typeof badge>
export type BadgeVariantProps = {
  size: NonNullable<Variants["size"]>
  color: NonNullable<Variants["color"]>
}

type Props = PropsWithChildren<BadgeVariantProps>

export function Badge({ children, color, size }: Props) {
  return <div className={badge({ color, size })}>{children}</div>
}
