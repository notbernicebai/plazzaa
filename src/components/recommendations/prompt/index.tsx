type RootProps = {}
export function Root({ children }: React.PropsWithChildren<RootProps>) {
  return <div className="font-sora flex flex-col gap-1">{children}</div>
}

type TitleProps = {}
export function Title({ children }: React.PropsWithChildren<TitleProps>) {
  return (
    <span className="export font-sora font-semibold text-base text-neutral-600">
      {children}
    </span>
  )
}

type SubtitleProps = {}
export function Subtitle({ children }: React.PropsWithChildren<SubtitleProps>) {
  return (
    <span className="export font-sora font-normal text-sm text-neutral-400">
      {children}
    </span>
  )
}
