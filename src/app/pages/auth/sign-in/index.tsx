import { useState, type ReactNode } from "react"
import { Controller, useForm } from "react-hook-form"

import * as ProblemDetail from "@/lib/http-problem-detail"
import * as RemoteData from "@/lib/remote-data"

import { useEnvUnsafe } from "@/stores/env"
import login from "@/api/endpoints/auth/login"

import { Topbar } from "@/components/topbar"
import { Centered as Header } from "@/components/header"
import * as Form from "@/components/form"
import { LinkText } from "@/components/link"
import { useToken } from "@/stores/token"
import { Redirect, useSearchParams } from "wouter"
import { analytics } from "@/api/analytics"

type FormValues = {
  email: string
  password: string
}

const defaultValues: FormValues = {
  email: "",
  password: "",
}

export function SignIn() {
  const [params] = useSearchParams()
  const redirect = params.get("redirect") ?? "/discover/"
  const [token, setToken] = useToken()

  const { API_URL } = useEnvUnsafe()
  const [passwordVisible, setPasswordVisible] = useState(false)

  type Status = RemoteData.RemoteData<ProblemDetail.ProblemDetail, null>
  const [status, setStatus] = useState<Status>(RemoteData.initial)

  const { control, handleSubmit } = useForm<FormValues>({
    criteriaMode: "all",
    mode: "onChange",
    shouldUseNativeValidation: true,
    defaultValues,
  })

  async function onSubmit(formValues: FormValues) {
    setStatus(RemoteData.pending)

    try {
      const token = await login(API_URL, formValues)
      setToken(token)
      setStatus(RemoteData.success(null))

      analytics.trackEvent("#LoginSuccessful", {
        email: formValues.email,
      })
    } catch (error) {
      if (ProblemDetail.isProblemDetail(error)) {
        setStatus(RemoteData.failure(error))
        return
      }

      throw error
    }
  }

  if (token !== null) {
    return <Redirect to={redirect} replace />
  }

  return (
    <section className="h-svh flex flex-col">
      <Topbar />

      <section className="pt-4 pb-12 flex flex-col gap-12 grow">
        <Header.Root>
          <Header.Title>Sign In</Header.Title>
          <Header.Subtitle>Welcome back! Sign in to continue</Header.Subtitle>
        </Header.Root>

        <Form.Root
          onSubmit={handleSubmit(onSubmit)}
          className="px-6 grow flex flex-col"
        >
          <div className="flex flex-col grow w-full gap-6">
            <Controller
              name="email"
              control={control}
              rules={{
                required: {
                  value: true,
                  message: "Required",
                },
                pattern: {
                  value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
                  message: "Invalid email",
                },
              }}
              render={({ field, fieldState }) => {
                const errorMap = Object.values(fieldState.error?.types ?? {})
                const errors = errorMap.filter((e) => typeof e === "string")

                return (
                  <Form.Field.Root>
                    <Form.Field.Label htmlFor={field.name}>
                      Email Address
                    </Form.Field.Label>
                    <Form.Control.Input
                      {...field}
                      id={field.name}
                      autoComplete="email"
                      color={fieldState.invalid ? "red" : "neutral"}
                      placeholder="Enter your email"
                      type="email"
                      disabled={RemoteData.isSuccess(status)}
                    />
                    <Form.Field.Errors errors={errors} />
                  </Form.Field.Root>
                )
              }}
            />

            <Controller
              name="password"
              control={control}
              rules={{
                required: { value: true, message: "Required" },
              }}
              render={({ field, fieldState }) => {
                const errorMap = Object.values(fieldState.error?.types ?? {})
                const errors = errorMap
                  .filter((e) => typeof e === "string")
                  .slice(0, 3)

                return (
                  <Form.Field.Root>
                    <Form.Field.Label htmlFor={field.name}>
                      Password
                    </Form.Field.Label>
                    <Form.Control.Input
                      {...field}
                      id={field.name}
                      autoComplete="current-password"
                      type={passwordVisible ? "text" : "password"}
                      placeholder="Enter your password"
                      color={fieldState.invalid ? "red" : "neutral"}
                      disabled={RemoteData.isSuccess(status)}
                    >
                      <Form.Button.TogglePassword
                        visible={passwordVisible}
                        onVisibleChange={setPasswordVisible}
                      />
                    </Form.Control.Input>

                    <Form.Field.Errors errors={errors} />

                    <div className="flex flex-row justify-end items-center">
                      <LinkText href="/auth/password/forgot">
                        Forgot Password?
                      </LinkText>
                    </div>
                  </Form.Field.Root>
                )
              }}
            />
          </div>
          <div className="flex flex-col gap-2">
            {RemoteData.fold3(status, {
              onNone: (): ReactNode => <></>,
              onFailure: (error): ReactNode => {
                if (error.status === 404) {
                  return <Form.Toast.SignInFailureEmailNotFound />
                }

                return <Form.Toast.SignInFailure />
              },
              onSuccess: (): ReactNode => <Form.Toast.SignInSuccess />,
            })}

            {RemoteData.fold(status, {
              onInitial: (): ReactNode => <Form.Button.SignIn />,
              onPending: (): ReactNode => <Form.Button.Pending />,
              onFailure: (): ReactNode => <Form.Button.TryAgain />,
              onSuccess: (): ReactNode => <Form.Button.SignInSuccess />,
            })}

            <div className="flex items-center justify-center gap-1">
              <span className="font-sora text-xs text-neutral-400">
                Don't have an account?
              </span>

              <LinkText href={`/auth/sign-up?redirect=${redirect}`}>
                Sign Up
              </LinkText>
            </div>
          </div>
        </Form.Root>
      </section>
    </section>
  )
}
