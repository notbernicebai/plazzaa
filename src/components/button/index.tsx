import type { ComponentProps, PropsWithChildren } from "react"
import {
  CheckCheckIcon,
  CheckIcon,
  CopyIcon,
  HeartIcon,
  LoaderCircleIcon,
  Share2Icon,
  XIcon,
} from "lucide-react"

import { Badge, type BadgeVariantProps } from "@/components/badge"
import { Pill, type PillVariantProps } from "@/components/pill"
import CompareIcon from "@/assets/icons/compare.svg?react"
import { Full } from "../compare/full"

type ButtonBadgeProps = ComponentProps<"button"> & BadgeVariantProps

export function ButtonBadge({
  children,
  color,
  size,
  type,
  className,
  ...props
}: PropsWithChildren<ButtonBadgeProps>) {
  return (
    <button
      type={type}
      className={`w-full cursor-pointer ${className}`}
      {...props}
    >
      <Badge color={color} size={size}>
        {children}
      </Badge>
    </button>
  )
}

type ButtonPillProps = ComponentProps<"button"> & PillVariantProps

export function ButtonPill({
  children,
  color,
  size,
  type,
  className,
  onClick,
}: PropsWithChildren<ButtonPillProps>) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-min cursor-pointer ${className}`}
    >
      <Pill color={color} size={size}>
        {children}
      </Pill>
    </button>
  )
}

type ButtonLikeProps = { active: boolean } & ComponentProps<"button">

export function ButtonLike({
  active,
  ...props
}: PropsWithChildren<ButtonLikeProps>) {
  return (
    <button type="button" className="rounded-full bg-[#FF6B6B] p-2" {...props}>
      <HeartIcon
        className={`size-4 ${active ? "fill-white" : "fill-none"} stroke-white`}
      />
    </button>
  )
}

type ButtonShareProps = {} & ComponentProps<"button">

export function ButtonShare({ ...props }: PropsWithChildren<ButtonShareProps>) {
  return (
    <button type="button" className="rounded-full bg-[#FF6B6B] p-2" {...props}>
      <Share2Icon className="size-4 fill-none stroke-white" />
    </button>
  )
}

type ButtonCopyProps = {} & ComponentProps<"button">

export function ButtonCopy({ ...props }: PropsWithChildren<ButtonCopyProps>) {
  return (
    <button type="button" className="rounded-full bg-[#FF6B6B] p-2" {...props}>
      <CopyIcon className="size-4 fill-none stroke-white" />
    </button>
  )
}

type ButtonLoadingProps = {} & ComponentProps<"button">
export function ButtonLoading({
  ...props
}: PropsWithChildren<ButtonLoadingProps>) {
  return (
    <button type="button" className="rounded-full bg-[#FF6B6B] p-2" {...props}>
      <LoaderCircleIcon className="animate-spin size-4 fill-none stroke-white" />
    </button>
  )
}

type ButtonFailureProps = {} & ComponentProps<"button">
export function ButtonFailure({
  ...props
}: PropsWithChildren<ButtonFailureProps>) {
  return (
    <button type="button" className="rounded-full bg-[#FF6B6B] p-2" {...props}>
      <XIcon className="size-4 fill-none stroke-white" />
    </button>
  )
}

type ButtonSuccessProps = {} & ComponentProps<"button">
export function ButtonSuccess({
  ...props
}: PropsWithChildren<ButtonSuccessProps>) {
  return (
    <button type="button" className="rounded-full bg-[#FF6B6B] p-2" {...props}>
      <CheckCheckIcon className="size-4 fill-none stroke-white" />
    </button>
  )
}

type ButtonTextProps = {} & ComponentProps<"button">
export function ButtonText({ children, ...props }: ButtonTextProps) {
  return (
    <button type="submit" {...props}>
      <span className="block text-primary font-sora text-xs font-bold underline">
        {children}
      </span>
    </button>
  )
}

type ButtonCompareProps = {
  selected: boolean
} & ComponentProps<"button">
export function ButtonCompare({
  selected,
  ...props
}: PropsWithChildren<ButtonCompareProps>) {
  if (selected) {
    return (
      <button type="button" className="rounded-full bg-primary p-2" {...props}>
        <CheckIcon className="size-4 stroke-white" />
      </button>
    )
  }

  return (
    <button type="button" className="rounded-full bg-[#FF6B6B] p-2" {...props}>
      <CompareIcon className="size-4 stroke-white" />
    </button>
  )
}

export function ButtonCompareFull() {
  return (
    <Full>
      <div className="rounded-full bg-[#FF6B6B]/20  p-2">
        <CompareIcon className="size-4 stroke-red-100/50 fill-red-500/0" />
      </div>
    </Full>
  )
}
