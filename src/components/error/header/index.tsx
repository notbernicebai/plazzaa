type RootProps = {}
export function Root({ children }: React.PropsWithChildren<RootProps>) {
  return <header className="flex flex-col gap-0">{children}</header>
}

type TitleProps = {}
export function Title({ children }: React.PropsWithChildren<TitleProps>) {
  return (
    <h1 className="font-sora font-semibold text-2xl text-neutral-600 flex flex-col justify-center items-start">
      {children}
    </h1>
  )
}

type SubtitleProps = {}
export function Subtitle({ children }: React.PropsWithChildren<SubtitleProps>) {
  return (
    <p className="font-sora font-semibold text-neutral-400 text-xs line-clamp-1">
      {children}
    </p>
  )
}
