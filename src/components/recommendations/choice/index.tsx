export { Root as Vibe } from "./vibe"

type RootProps = {}
export function Root({ children }: React.PropsWithChildren<RootProps>) {
  return (
    <div
      className="
        bg-neutral-50 border-1 border-neutral-100 rounded-2xl px-8 py-4 text-neutral-400
        group-data-checked:bg-primary/5 group-data-checked:border-primary group-data-checked:text-primary 
      "
    >
      <div className="flex flex-col gap-1 justify-center items-center">
        {children}
      </div>
    </div>
  )
}

type TitleProps = {}
export function Title({ children }: React.PropsWithChildren<TitleProps>) {
  return (
    <span className="font-sora font-medium text-sm text-neutral-400 group-data-checked:text-primary">
      {children}
    </span>
  )
}

type SubtitleProps = {}
export function Subtitle({ children }: React.PropsWithChildren<SubtitleProps>) {
  return <span className="font-sora text-xs text-left ">{children}</span>
}
