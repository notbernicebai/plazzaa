import { ErrorBoundary as __ErrorBoundary } from "react-error-boundary"

import * as ErrorPage from "@/components/error"
import { isApiError } from "@/lib/errors-v2/api"

export function ErrorBoundary({ children }: React.PropsWithChildren<{}>) {
  return (
    <__ErrorBoundary
      fallbackRender={({ error }) => {
        if (isApiError(error)) {
          console.log("ApiError", error)
          return (
            <ErrorPage.Root>
              <ErrorPage.Header.Root>
                <ErrorPage.Header.Title>{error.code}</ErrorPage.Header.Title>

                <ErrorPage.Header.Subtitle>
                  {error.request.url}
                </ErrorPage.Header.Subtitle>
              </ErrorPage.Header.Root>

              <ErrorPage.Body>
                Something went wrong while loading this page. You can go back
                home or report the issue so we can look into it.
              </ErrorPage.Body>

              <ErrorPage.Control.Root>
                <ErrorPage.Control.Report error={JSON.stringify(error)} />
                <ErrorPage.Control.GoHome />
              </ErrorPage.Control.Root>
            </ErrorPage.Root>
          )
        }

        if (error instanceof Error) {
          const name = error.name
          const message = error.message

          return (
            <ErrorPage.Root>
              <ErrorPage.Header.Root>
                <ErrorPage.Header.Title>{name}</ErrorPage.Header.Title>
                <ErrorPage.Header.Subtitle>{message}</ErrorPage.Header.Subtitle>
              </ErrorPage.Header.Root>

              <ErrorPage.Body>
                Something went wrong while loading this page. You can go back
                home or report the issue so we can look into it.
              </ErrorPage.Body>

              <ErrorPage.Control.Root>
                <ErrorPage.Control.Report error={error.toString()} />
                <ErrorPage.Control.GoHome />
              </ErrorPage.Control.Root>
            </ErrorPage.Root>
          )
        }

        return (
          <ErrorPage.Root>
            <ErrorPage.Header.Root>
              <ErrorPage.Header.Title>
                Oops! Something unexpected happened
              </ErrorPage.Header.Title>
            </ErrorPage.Header.Root>

            <ErrorPage.Body>
              Something went wrong while loading this page. You can go back home
              or report the issue so we can look into it.
            </ErrorPage.Body>

            <ErrorPage.Control.Root>
              <ErrorPage.Control.Report error={JSON.stringify(error)} />
              <ErrorPage.Control.GoHome />
            </ErrorPage.Control.Root>
          </ErrorPage.Root>
        )
      }}
    >
      {children}
    </__ErrorBoundary>
  )
}
