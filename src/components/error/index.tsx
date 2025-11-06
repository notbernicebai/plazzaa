import * as Logo from "@/components/logo"

export * as Header from "./header"
export * as Control from "./control"

type BodyProps = {}
export function Body({ children }: React.PropsWithChildren<BodyProps>) {
  return (
    <p className="font-sora text-sm text-neutral-400 font-medium">{children}</p>
  )
}

type RootProps = {}
export function Root({ children }: React.PropsWithChildren<RootProps>) {
  return (
    <section className="h-svh bg-white flex flex-col justify-center items-center p-6">
      <div className="w-full justify-center items-center">
        <Logo.Root>
          <Logo.Icon bg="fill-primary" letter="fill-white" size="md" />
          <Logo.Text size="md" color="black" />
        </Logo.Root>
      </div>

      <div className="grow flex flex-col gap-4 justify-center w-full">
        {children}
      </div>

      <div className="font-sora text-xxs text-neutral-400 text-center font-medium w-full">
        {navigator.userAgent ?? "unable to detect useragent"}
      </div>
    </section>
  )
}
