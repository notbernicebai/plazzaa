import { CheckIcon, CopyIcon, LoaderIcon, XIcon } from "lucide-react"
import { useState, type PropsWithChildren } from "react"

import * as RemoteData from "@/lib/remote-data"

type RootProps = {}
export function Root({ children }: PropsWithChildren<RootProps>) {
  return (
    <div className="h-svh flex flex-col">
      <section className="grow flex flex-col gap-4 p-6 justify-center">
        {children}
      </section>
      <UserAgent />
    </div>
  )
}

type HeaderProps = {}
export function Header({ children }: PropsWithChildren<HeaderProps>) {
  return <header className="flex flex-col">{children}</header>
}

type TitleProps = {}
export function Title({ children }: PropsWithChildren<TitleProps>) {
  return (
    <h1 className="font-sora text-xl text-neutral-600 font-medium capitalize">
      {children}
    </h1>
  )
}

type SubtitleProps = {}
export function Subtitle({ children }: PropsWithChildren<SubtitleProps>) {
  return (
    <p className="text-neutral-400 text-sm font-medium font-sora">{children}</p>
  )
}

type ContentProps = {}
export function Content({ children }: PropsWithChildren<ContentProps>) {
  return <p className="font-sora text-neutral-600">{children}</p>
}

type AlertProps = {}
export function Alert({ children }: PropsWithChildren<AlertProps>) {
  return (
    <div className="font-sora text-red-600 bg-red-50 border-1 border-red-100 rounded-2xl p-6 text-xs">
      {children}
    </div>
  )
}

export function Dump({ value, exact }: { value: unknown; exact: boolean }) {
  const json = JSON.stringify(value, null, 2)
  type CopyStatus = RemoteData.RemoteData<string, null>
  const [copyStatus, setCopyStatus] = useState<CopyStatus>(RemoteData.initial)

  return (
    <div className="flex flex-col gap-4 bg-red-50/50 border-1 border-red-100 rounded-2xl p-4">
      <div className="flex flex-row justify-between items-center">
        <span className="font-sora font-bold text-xs text-red-400">
          Error Dump
        </span>
        <button
          className="flex flex-row gap-1 items-center font-sora font-bold text-xs text-red-400"
          onClick={() => {
            const messageNotAllowed = "[clipboard]: not allowed"
            const messageUnsupported = "[clipboard]: not supported"
            const agent = navigator?.userAgent ?? " not supported"
            const date = new Date()

            const message = `[Date]\n${date}\n\n[User Agent]:\n${agent}\n\n[Error Dump]\n${json}`

            setCopyStatus(RemoteData.pending)

            if (!navigator?.clipboard) {
              setCopyStatus(RemoteData.failure(messageUnsupported))
              return
            }

            navigator.clipboard
              .writeText(message)
              .then(() => setCopyStatus(RemoteData.success(null)))
              .catch(() => setCopyStatus(RemoteData.failure(messageNotAllowed)))
          }}
        >
          {RemoteData.fold(copyStatus, {
            onInitial: () => <CopyIcon className="size-4" />,
            onPending: () => <LoaderIcon className="animate-spin size-4" />,
            onFailure: () => <XIcon className="size-4" />,
            onSuccess: () => <CheckIcon className="size-4" />,
          })}
          Copy
        </button>
      </div>
      {exact ? (
        <pre className="overflow-scroll max-h-150 font-sora text-red-600 text-xs">
          {json}
        </pre>
      ) : (
        <div className="overflow-scroll max-h-150 font-sora text-red-600 text-xs">
          {json}
        </div>
      )}
    </div>
  )
}

export function UserAgent() {
  return (
    <div className="p-6 fixed bottom-0 left-0  font-sora text-xs text-neutral-400 text-center">
      {navigator.userAgent ?? "Unable to detect UserAgent"}
    </div>
  )
}
