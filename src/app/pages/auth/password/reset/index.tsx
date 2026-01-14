import { useState, type ReactNode } from "react"
import { Controller, useForm } from "react-hook-form"

import * as RemoteData from "@/lib/remote-data"

import { Topbar } from "@/components/topbar"
import { Centered as Header } from "@/components/header"
import * as Form from "@/components/form"
import * as ProblemDetail from "@/lib/http-problem-detail"

import { LinkText } from "@/components/link"
import { useEnvUnsafe } from "@/stores/env"
import resetpassword from "@/api/endpoints/auth/resetpassword"

export function Reset() {
  const { API_URL } = useEnvUnsafe()
  const [passwordVisible, setPasswordVisible] = useState(false)

  type Status = RemoteData.RemoteData<ProblemDetail.ProblemDetail, null>
  const [status, setStatus] = useState<Status>(RemoteData.initial)

  type FormValues = {
    otp: string
    email: string
    password: string
  }

  const defaultValues: FormValues = {
    otp: "",
    email: "",
    password: "",
  }

  const { control, handleSubmit } = useForm<FormValues>({
    criteriaMode: "all",
    mode: "onChange",
    shouldUseNativeValidation: true,
    defaultValues,
  })

  async function onSubmit(formValues: FormValues) {
    setStatus(RemoteData.pending)

    try {
      await resetpassword(API_URL, formValues)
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

      <section className="pt-4 pb-12 px-6 flex flex-col gap-12 grow">
        <Header.Root>
          <Header.Title>Reset Password</Header.Title>
          <Header.Subtitle>
            Fill in the details to complete your password reset.
          </Header.Subtitle>
        </Header.Root>

        <Form.Root
          onSubmit={handleSubmit(onSubmit)}
          className="grow flex flex-col"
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
              name="otp"
              control={control}
              rules={{
                required: {
                  value: true,
                  message: "Required",
                },
                pattern: {
                  value: /^\d{6}$/,
                  message: "Invalid code",
                },
              }}
              render={({ field, fieldState }) => {
                const errorMap = Object.values(fieldState.error?.types ?? {})
                const errors = errorMap.filter((e) => typeof e === "string")

                return (
                  <Form.Field.Root>
                    <Form.Field.Label htmlFor={field.name}>
                      Verification Code
                    </Form.Field.Label>
                    <Form.Control.Input
                      {...field}
                      id={field.name}
                      autoComplete="off"
                      color={fieldState.invalid ? "red" : "neutral"}
                      placeholder="Enter the code sent to your email"
                      type="text"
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
                minLength: { value: 10, message: "Too short" },
                validate: {
                  noWhitespace: function excludeWhitespace(
                    v: string,
                  ): string | true {
                    const message = "Spaces not allowed"
                    return /^\S+$/.test(v) || message
                  },
                  oneDigit: function (v: string): true | string {
                    const message = "Must have a digit"
                    return /[0-9]/.test(v) || message
                  },

                  oneSymbol: function (v: string): string | true {
                    const message = "Must have a symbol"
                    return /[^a-zA-Z0-9\s]/.test(v) || message
                  },
                  oneUppercase: function (v: string): string | true {
                    const message = "Must have an uppercase"
                    return /[A-Z]/.test(v) || message
                  },

                  oneLowercase: function (v: string): string | true {
                    const message = "Must have a lowercase"
                    return /[a-z]/.test(v) || message
                  },
                },
              }}
              render={({ field, fieldState }) => {
                const errorMap = Object.values(fieldState.error?.types ?? {})
                const errors = errorMap
                  .filter((e) => typeof e === "string")
                  .slice(0, 3)

                return (
                  <Form.Field.Root>
                    <Form.Field.Label htmlFor={field.name}>
                      Change Password
                    </Form.Field.Label>
                    <Form.Control.Input
                      {...field}
                      id={field.name}
                      autoComplete="off"
                      type={passwordVisible ? "text" : "password"}
                      placeholder="Enter your new password"
                      color={fieldState.invalid ? "red" : "neutral"}
                      disabled={RemoteData.isSuccess(status)}
                    >
                      <Form.Button.TogglePassword
                        visible={passwordVisible}
                        onVisibleChange={setPasswordVisible}
                      />
                    </Form.Control.Input>

                    <Form.Field.Errors errors={errors} />
                  </Form.Field.Root>
                )
              }}
            />
          </div>
          <div className="flex flex-col gap-2">
            {RemoteData.fold3(status, {
              onNone: (): ReactNode => <></>,
              onFailure: (): ReactNode => <Form.Toast.PasswordResetFailure />,
              onSuccess: (): ReactNode => <Form.Toast.PasswordResetSuccess />,
            })}

            {RemoteData.fold(status, {
              onInitial: (): ReactNode => <Form.Button.ResetPassword />,
              onPending: (): ReactNode => <Form.Button.Pending />,
              onFailure: (): ReactNode => <Form.Button.TryAgain />,
              onSuccess: (): ReactNode => <Form.Button.PasswordResetSuccess />,
            })}

            <div className="flex items-center justify-center gap-1">
              <span className="font-sora text-xs text-neutral-400">
                Didn't get a code?
              </span>

              <LinkText href="/auth/password/forgot">Resend</LinkText>
            </div>
          </div>
        </Form.Root>
      </section>
    </section>
  )
}
