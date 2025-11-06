import type { LucideIcon } from "lucide-react"

type RootProps = { title: string; icon: LucideIcon; subtitle: string }
export function Root({
  children,
  ...props
}: React.PropsWithChildren<RootProps>) {
  return (
    <div
      className="
        bg-neutral-50 border-1 border-neutral-100 rounded-2xl p-4 text-neutral-400
        group-data-checked:bg-primary/5 group-data-checked:border-primary group-data-checked:text-primary 
      "
    >
      <Choice {...props} />
    </div>
  )
}

type Props = { title: string; icon: LucideIcon; subtitle: string }
function Choice({
  title,
  subtitle,
  icon: Icon,
}: React.PropsWithChildren<Props>) {
  return (
    <div className="flex flex-row gap-4 justify-center items-center">
      <div className="flex flex-col gap-2 items-start">
        <div className="w-full flex flex-row justify-start items-center gap-4">
          <Icon className="size-5" />
          <span className="font-sora font-medium text-base text-neutral-400 group-data-checked:text-primary">
            {title}
          </span>
        </div>
        <span className="font-sora text-xs text-left ">{subtitle}</span>
      </div>
    </div>
  )
}
