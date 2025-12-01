import { useState, type ReactNode } from "react"
import { Controller, useForm } from "react-hook-form"
import { Redirect } from "wouter"

import * as ProblemDetail from "@/lib/http-problem-detail"
import * as RemoteData from "@/lib/remote-data"

import { useToken } from "@/stores/token"
import { useEnvUnsafe } from "@/stores/env"

import { Topbar } from "@/components/topbar"
import * as Scroll from "@/components/scroll"
import { Centered as Header } from "@/components/header"
import * as Form from "@/components/form"
import { Badge } from "@/components/badge"
import NigeriaIcon from "@/assets/icons/nigeria.svg?react"
import { UserRoundIcon } from "lucide-react"
import { useUserProfile } from "@/hooks/user/profile"

export function Edit() {
  const { API_URL } = useEnvUnsafe()
  const [token] = useToken()
  const profile = useUserProfile(API_URL, token)

  if (token === null) {
    return <Redirect to="/auth/sign-in" replace />
  }

  type Status = RemoteData.RemoteData<ProblemDetail.ProblemDetail, null>
  const [status, setStatus] = useState<Status>(RemoteData.initial)

  type FormValues = {
    name: string
    email: string
    telephone: string
    token: string
  }

  const { control, handleSubmit } = useForm<FormValues>({
    criteriaMode: "all",
    mode: "onChange",
    shouldUseNativeValidation: true,
  })

  async function onSubmit(formValues: FormValues) {
    if (!RemoteData.isSuccess(profile)) return

    console.log("form edit profile", formValues)
    setStatus(RemoteData.pending)

    setTimeout(() => {
      const condition = 0.5 < Math.random()
      const success = RemoteData.success(null)
      const failure = RemoteData.failure(
        null as any as ProblemDetail.ProblemDetail,
      )

      setStatus(condition ? success : failure)
    }, 2000)

    console.log(API_URL)
  }

  return (
    <section className="h-svh flex flex-col">
      <Topbar />
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <div className="pt-4 pb-12 flex flex-col gap-8 grow">
        <Header.Root>
          <Header.Title>Edit Profile</Header.Title>
        </Header.Root>

        <div className="w-full flex justify-center items-center">
          <div className="h-28 w-28 bg-neutral-50 border-1 border-neutral-100 rounded-full flex justify-center items-center">
            <UserRoundIcon className="size-16 text-neutral-200" />
          </div>
        </div>

        <Form.Root
          onSubmit={handleSubmit(onSubmit)}
          className="px-6 grow flex flex-col"
        >
          <div className="flex flex-col grow w-full gap-6">
            {RemoteData.fold3Unsafe(profile, {
              onNone: () => <PendingFormInput />,
              onSuccess: ({ name }) => (
                <Controller
                  name="name"
                  defaultValue={name}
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
                    const errorMap = Object.values(
                      fieldState.error?.types ?? {},
                    )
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
              ),
            })}

            {RemoteData.fold3Unsafe(profile, {
              onNone: () => <PendingFormInput />,
              onSuccess: ({ email }) => (
                <Controller
                  name="email"
                  defaultValue={email}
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
                    const errorMap = Object.values(
                      fieldState.error?.types ?? {},
                    )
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
              ),
            })}

            {RemoteData.fold3Unsafe(profile, {
              onNone: () => <PendingFormInput />,
              onSuccess: ({ telephone }) => (
                <Controller
                  name="telephone"
                  defaultValue={telephone.replace("+234", "0")}
                  control={control}
                  rules={{
                    required: {
                      value: true,
                      message: "Required",
                    },
                    pattern: {
                      value: /^0?(7|8|9)\d{9}$/,
                      message: "Invalid phone number",
                    },
                  }}
                  render={({ field, fieldState }) => {
                    const errorMap = Object.values(
                      fieldState.error?.types ?? {},
                    )
                    const errors = errorMap.filter((e) => typeof e === "string")

                    return (
                      <Form.Field.Root>
                        <Form.Field.Label htmlFor={field.name}>
                          Phone Number
                        </Form.Field.Label>

                        <Form.Control.Input
                          {...field}
                          id={field.name}
                          autoComplete="tel-national"
                          color={fieldState.invalid ? "red" : "neutral"}
                          type="tel"
                          placeholder="Enter your phone number"
                          disabled={RemoteData.isSuccess(status)}
                        >
                          <Badge color="neutral" size="xs">
                            <NigeriaIcon className="size-4" />
                            <span>+234</span>
                          </Badge>
                        </Form.Control.Input>
                        <Form.Field.Errors errors={errors} />
                      </Form.Field.Root>
                    )
                  }}
                />
              ),
            })}
          </div>
          <div className="flex flex-col gap-2">
            {RemoteData.fold3(status, {
              onNone: (): ReactNode => <></>,
              onFailure: (): ReactNode => <Form.Toast.EditProfileFailure />,
              onSuccess: (): ReactNode => <Form.Toast.EditProfileSuccess />,
            })}

            {RemoteData.fold(status, {
              onInitial: (): ReactNode => <Form.Button.SaveChanges />,
              onPending: (): ReactNode => <Form.Button.Pending />,
              onFailure: (): ReactNode => <Form.Button.TryAgain />,
              onSuccess: (): ReactNode => <Form.Button.Saved />,
            })}
          </div>
        </Form.Root>
      </div>
    </section>
  )
}

function PendingFormInput() {
  return (
    <div className="flex flex-col gap-2">
      <div className="block h-5 w-32 bg-neutral-100 border-1 border-neutral-200 animate-pulse rounded-md" />
      <div className="block h-12 w-full bg-neutral-100 border-1 border-neutral-200 animate-pulse rounded-xl" />
    </div>
  )
}
