import { ButtonBadge } from "@/components/button"
import { LinkBadge } from "@/components/link"
import * as RemoteData from "@/lib/remote-data"
import {
  CopyIcon,
  LoaderIcon,
  XIcon,
  CheckCheckIcon,
  RefreshCwIcon,
} from "lucide-react"
import React from "react"

type RootProps = {}
export function Root({ children }: React.PropsWithChildren<RootProps>) {
  return <div className="flex flex-row gap-1 justify-start">{children}</div>
}

type ReportProps = { error: string }
export function Report({ error }: ReportProps) {
  type Status = RemoteData.RemoteData<string, null>
  const [status, setStatus] = React.useState<Status>(RemoteData.initial)
  return (
    <div>
      <ButtonBadge
        size="md"
        color="black"
        onClick={() => {
          const date = new Date()
          const agent = navigator?.userAgent ?? " not supported"
          const page = window.location.href
          const messageNotAllowed = "[clipboard]: not allowed"
          const messageUnsupported = "[clipboard]: not supported"
          const message = `[Date]\n${date}\n\n[User Agent]:\n${agent}\n\n[Page]\n${page}\n\n[Error Dump]\n${error}`

          setStatus(RemoteData.pending)

          if (!navigator?.clipboard) {
            setStatus(RemoteData.failure(messageUnsupported))
            return
          }

          navigator.clipboard
            .writeText(message)
            .then(() => setStatus(RemoteData.success(null)))
            .catch(() => setStatus(RemoteData.failure(messageNotAllowed)))
        }}
      >
        {RemoteData.fold(status, {
          onInitial: () => (
            <>
              <CopyIcon className="size-4" />
              Copy Issue
            </>
          ),
          onPending: () => (
            <>
              <LoaderIcon className="animate-spin size-4" />
              Copying
            </>
          ),
          onFailure: () => (
            <>
              <XIcon className="size-4" />
              Not Supported
            </>
          ),
          onSuccess: () => (
            <>
              <CheckCheckIcon className="size-4" />
              Copied
            </>
          ),
        })}
      </ButtonBadge>
    </div>
  )
}

export function GoHome() {
  return (
    <div>
      <LinkBadge href="/discover" size="md" color="white">
        Go Home
      </LinkBadge>
    </div>
  )
}

export function Retry() {
  return (
    <div>
      <ButtonBadge size="md" color="white">
        <RefreshCwIcon className="size-4" />
        Retry
      </ButtonBadge>
    </div>
  )
}
