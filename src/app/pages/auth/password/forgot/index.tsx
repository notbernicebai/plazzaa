import { useState, type ReactNode } from "react"
import { Controller, useForm } from "react-hook-form"

import * as ProblemDetail from "@/lib/http-problem-detail"
import * as RemoteData from "@/lib/remote-data"

import { Topbar } from "@/components/topbar"
import { Centered as Header } from "@/components/header"
import * as Form from "@/components/form"

export function Forgot() {
  type Status = RemoteData.RemoteData<ProblemDetail.ProblemDetail, null>
  const [status, setStatus] = useState<Status>(RemoteData.initial)

  type FormValues = {
    email: string
  }

  const defaultValues: FormValues = {
    email: "",
  }

  const { control, handleSubmit } = useForm<FormValues>({
    criteriaMode: "all",
    mode: "onChange",
    shouldUseNativeValidation: true,
    defaultValues,
  })

  async function onSubmit(formValues: FormValues) {
    console.log("[submitted]", formValues)

    setStatus(RemoteData.pending)

    setTimeout(() => {
      const condition = 0.5 < Math.random()
      const success = RemoteData.success(null)
      const failure = RemoteData.failure(
        null as any as ProblemDetail.ProblemDetail,
      )

      setStatus(condition ? success : failure)
    }, 2000)
  }

  return (
    <section className="h-svh flex flex-col">
      <Topbar />

      <section className="pt-4 pb-12 flex flex-col gap-12 grow">
        <Header.Root>
          <Header.Title>Forgot Password?</Header.Title>
          <Header.Subtitle>
            Enter your email to receive a verification code.
          </Header.Subtitle>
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
          </div>
          <div className="flex flex-col gap-2">
            {RemoteData.fold3(status, {
              onNone: (): ReactNode => <></>,
              onFailure: (): ReactNode => <Form.Toast.VerifcationCodeFailure />,
              onSuccess: (): ReactNode => <Form.Toast.VerifcationCodeSuccess />,
            })}

            {RemoteData.fold(status, {
              onInitial: (): ReactNode => <Form.Button.Send />,
              onPending: (): ReactNode => <Form.Button.Pending />,
              onFailure: (): ReactNode => <Form.Button.TryAgain />,
              onSuccess: (): ReactNode => <Form.Button.Proceed />,
            })}
          </div>
        </Form.Root>
      </section>
    </section>
  )
}
