export function Empty({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="grow flex flex-col gap-1 justify-center items-center">
      <span className="font-sora font-medium text-sm text-neutral-400">
        {children}
      </span>
    </div>
  )
}
