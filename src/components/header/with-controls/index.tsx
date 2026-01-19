import type { PropsWithChildren } from "react"

export * as Control from "./control"
export * as Skeleton from "./skeleton"

type RootProps = {}
export function Root({ children }: PropsWithChildren<RootProps>) {
  return (
    <header className="w-full flex flex-row gap-2 justify-between items-start">
      {children}
    </header>
  )
}

type HeaderProps = {}
export function Content({ children }: PropsWithChildren<HeaderProps>) {
  return (
    <div className="grow min-w-0">
      <div className="flex flex-col items-start">{children}</div>
    </div>
  )
}

type TitleProps = { children: string }
export function Title({ children }: TitleProps) {
  return (
    <h1>
      <span className="leading-none font-bold text-2xl font-sora text-neutral-600">
        {children}
      </span>
    </h1>
  )
}

type SubtitleProps = {}
export function Subtitle({ children }: PropsWithChildren<SubtitleProps>) {
  return (
    <p className="font-sora text-sm text-neutral-400 line-clamp-2 w-full">
      {children}
    </p>
  )
}
