import { useState, type ReactNode } from "react"
import { Controller, useForm } from "react-hook-form"

import * as ProblemDetail from "@/lib/http-problem-detail"
import * as RemoteData from "@/lib/remote-data"

import { Topbar } from "@/components/topbar"
import { Centered as Header } from "@/components/header"
import * as Form from "@/components/form"
import logout from "@/api/endpoints/auth/logout"
import { useEnvUnsafe } from "@/stores/env"
import { useToken } from "@/stores/token"
import { Redirect } from "wouter"

type FormValues = { token: string }

export function SignOut() {
  const { API_URL } = useEnvUnsafe()
  const [token, setToken] = useToken()

  if (token === null) {
    return <Redirect to="/discover" replace />
  }

  const { control, handleSubmit } = useForm<FormValues>({
    criteriaMode: "all",
    mode: "onChange",
    shouldUseNativeValidation: true,
    defaultValues: { token },
  })

  type Status = RemoteData.RemoteData<ProblemDetail.ProblemDetail, null>
  const [status, setStatus] = useState<Status>(RemoteData.initial)

  async function onSubmit(formValues: FormValues) {
    setStatus(RemoteData.pending)

    try {
      await logout(API_URL, formValues.token)
      setToken(null)
      setStatus(RemoteData.success(null))
    } catch (error) {
      if (ProblemDetail.isProblemDetail(error)) {
        setStatus(RemoteData.failure(error))
        return
      }

      throw error
    }
  }

  return (
    <section className="h-svh flex flex-col">
      <Topbar />

      <section className="pt-4 pb-12 flex flex-col gap-12 grow">
        <Header.Root>
          <Header.Title>Sign Out</Header.Title>
          <Header.Subtitle>We hope to see you again soon.</Header.Subtitle>
        </Header.Root>

        <Form.Root
          onSubmit={handleSubmit(onSubmit)}
          className="px-6 grow flex flex-col"
        >
          <div className="flex flex-col grow w-full gap-6">
            <Controller name="token" control={control} render={() => <></>} />
          </div>
          <div className="flex flex-col gap-2">
            {RemoteData.fold3(status, {
              onNone: (): ReactNode => <></>,
              onFailure: (): ReactNode => <Form.Toast.SignOutFailure />,
              onSuccess: (): ReactNode => <Form.Toast.SignOutSuccess />,
            })}

            {RemoteData.fold(status, {
              onInitial: (): ReactNode => {
                return (
                  <>
                    <Form.Button.SignOut />
                    <Form.Button.SignOutAbort />
                  </>
                )
              },
              onPending: (): ReactNode => <Form.Button.Pending />,
              onFailure: (): ReactNode => <Form.Button.TryAgain />,
              onSuccess: (): ReactNode => <Form.Button.SignOutSuccess />,
            })}
          </div>
        </Form.Root>
      </section>
    </section>
  )
}
