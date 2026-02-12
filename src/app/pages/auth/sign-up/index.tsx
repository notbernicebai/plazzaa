import { useState, type ReactNode } from "react"
import { Controller, useForm } from "react-hook-form"

import * as RemoteData from "@/lib/remote-data"

import { Topbar } from "@/components/topbar"
import { Centered as Header } from "@/components/header"
import * as Form from "@/components/form"
import * as ProblemDetail from "@/lib/http-problem-detail"
import register from "@/api/endpoints/auth/register"
import { useEnvUnsafe } from "@/stores/env"
import { LinkText } from "@/components/link"
import { useToken } from "@/stores/token"
import { Redirect, useSearchParams } from "wouter"
import login from "@/api/endpoints/auth/login"
import { analytics } from "@/api/analytics"

type FormValues = {
  name: string
  email: string
  telephone: string
  password: string
}

const defaultValues: FormValues = {
  name: "",
  email: "",
  telephone: "08111386111",
  password: "",
}

export function SignUp() {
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

    const telephone = formValues.telephone.startsWith("0")
      ? `+234${formValues.telephone.slice(1)}`
      : `+234${formValues.telephone}`

    try {
      await register(API_URL, { ...formValues, telephone })
      const token = await login(API_URL, {
        email: formValues.email,
        password: formValues.password,
      })
      setToken(token)
      setStatus(RemoteData.success(null))

      analytics.trackEvent("#SignupCompleted", {
        email: formValues.email,
        name: formValues.name,
      })
    } catch (error) {
      if (ProblemDetail.isProblemDetail(error)) {
        if (error.status === 409) {
          console.log("conflicting email")
        }
        setStatus(RemoteData.failure(error))
      }

      throw error
    }
  }

  if (token !== null) {
    return (
      <Redirect to={`/user/onboarding/step-1?redirect=${redirect}`} replace />
    )
  }

  return (
    <section className="h-svh flex flex-col">
      <Topbar />

      <section className="pt-4 pb-12 flex flex-col gap-12 grow">
        <Header.Root>
          <Header.Title>Sign Up</Header.Title>
          <Header.Subtitle>Create an account!</Header.Subtitle>
        </Header.Root>

        <Form.Root
          onSubmit={handleSubmit(onSubmit)}
          className="px-6 grow flex flex-col"
        >
          <div className="flex flex-col grow w-full gap-6">
            <Controller
              name="name"
              control={control}
              rules={{
                required: {
                  value: true,
                  message: "Required",
                },
                pattern: {
                  value: /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/,
                  message: "Invalid name",
                },
              }}
              render={({ field, fieldState }) => {
                const errorMap = Object.values(fieldState.error?.types ?? {})
                const errors = errorMap.filter((e) => typeof e === "string")

                return (
                  <Form.Field.Root>
                    <Form.Field.Label htmlFor={field.name}>
                      Full name
                    </Form.Field.Label>
                    <Form.Control.Input
                      {...field}
                      id={field.name}
                      autoComplete="name"
                      color={fieldState.invalid ? "red" : "neutral"}
                      placeholder="Enter your full name"
                      type="text"
                      disabled={RemoteData.isSuccess(status)}
                    />
                    <Form.Field.Errors errors={errors} />
                  </Form.Field.Root>
                )
              }}
            />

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

            {/* <Controller */}
            {/*   name="telephone" */}
            {/*   control={control} */}
            {/*   rules={{ */}
            {/*     required: { */}
            {/*       value: true, */}
            {/*       message: "Required", */}
            {/*     }, */}
            {/*     pattern: { */}
            {/*       value: /^0?(7|8|9)\d{9}$/, */}
            {/*       message: "Invalid phone number", */}
            {/*     }, */}
            {/*   }} */}
            {/*   render={({ field, fieldState }) => { */}
            {/*     const errorMap = Object.values(fieldState.error?.types ?? {}) */}
            {/*     const errors = errorMap.filter((e) => typeof e === "string") */}
            {/**/}
            {/*     return ( */}
            {/*       <Form.Field.Root> */}
            {/*         <Form.Field.Label htmlFor={field.name}> */}
            {/*           Phone Number */}
            {/*         </Form.Field.Label> */}
            {/**/}
            {/*         <Form.Control.Input */}
            {/*           {...field} */}
            {/*           id={field.name} */}
            {/*           autoComplete="tel-national" */}
            {/*           color={fieldState.invalid ? "red" : "neutral"} */}
            {/*           type="tel" */}
            {/*           placeholder="Enter your phone number" */}
            {/*           disabled={RemoteData.isSuccess(status)} */}
            {/*         > */}
            {/*           <Badge color="neutral" size="xs"> */}
            {/*             <NigeriaIcon className="size-4" /> */}
            {/*             <span>+234</span> */}
            {/*           </Badge> */}
            {/*         </Form.Control.Input> */}
            {/*         <Form.Field.Errors errors={errors} /> */}
            {/*       </Form.Field.Root> */}
            {/*     ) */}
            {/*   }} */}
            {/* /> */}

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
                  </Form.Field.Root>
                )
              }}
            />
          </div>
          <div className="flex flex-col gap-2">
            {RemoteData.fold3(status, {
              onNone: (): ReactNode => <></>,
              onFailure: (error): ReactNode => {
                if (error.status === 409) {
                  return <Form.Toast.SignUpFailureEmailTaken />
                }

                return <Form.Toast.SignUpFailure />
              },
              onSuccess: (): ReactNode => <Form.Toast.SignUpSuccess />,
            })}

            {RemoteData.fold(status, {
              onInitial: (): ReactNode => <Form.Button.SignUp />,
              onPending: (): ReactNode => <Form.Button.Pending />,
              onFailure: (): ReactNode => <Form.Button.TryAgain />,
              onSuccess: (): ReactNode => <Form.Button.AccountCreated />,
            })}

            <div className="flex items-center justify-center gap-1">
              <span className="font-sora text-xs text-neutral-400">
                Already have an account?
              </span>

              <LinkText href={`/auth/sign-in?redirect=${redirect}`}>
                Sign In
              </LinkText>
            </div>
          </div>
        </Form.Root>
      </section>
    </section>
  )
}
