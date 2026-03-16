import type { PropsWithChildren } from "react"

import { Logo } from "@/assets/icons/logo"
import { tw } from "@/utils"
import { cva, type VariantProps } from "class-variance-authority"

type RootProps = {}
export function Root({ children }: PropsWithChildren<RootProps>) {
  return (
    <div className="w-min-content flex flex-row items-center justify-center">
      {children}
    </div>
  )
}

const SIZE = {
  sm: 4 * 4,
  md: 6 * 4,
  lg: 8 * 4,
  xl: 10 * 4,
}

type IconProps = {
  bg: string
  letter: string
  size: keyof typeof SIZE
}
export function Icon({ bg, letter, size }: IconProps) {
  return (
    <Logo
      fillBg={bg}
      fillLetter={letter}
      width={SIZE[size]}
      height={SIZE[size]}
    />
  )
}

const text = (function () {
  const base = tw`font-fredoka font-semibold capitalize`

  const primary = tw`text-primary`
  const white = tw`text-white`
  const light = tw`text-neutral-200`
  const black = tw`text-neutral-600`

  const color = { white, primary, light, black } as const

  const sm = tw`text-xs`
  const md = tw`text-base`
  const lg = tw`text-2xl`
  const xl = tw`text-4xl`

  const size = { sm, md, lg, xl } as const

  const variants = { color, size } as const

  return cva(base, { variants })
})()

type TextVariants = VariantProps<typeof text>
export type TextVariantProps = {
  size: NonNullable<TextVariants["size"]>
  color: NonNullable<TextVariants["color"]>
}

type TextProps = {}
export function Text({ color, size }: TextProps & TextVariantProps) {
  return <div className={text({ color, size })}>Plazzaa</div>
}
