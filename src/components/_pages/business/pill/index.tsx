export function Pill({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="whitespace-nowrap rounded-s-full bg-neutral-100 backdrop-blur-xs rounded-e-full py-2 px-2">
      <span className="flex flex-row gap-1 items-center justify-center leading-none text-neutral-700 text-xs font-bold">
        {children}
      </span>
    </div>
  )
}
