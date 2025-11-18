import React, { type ReactNode } from "react"
import { Controller, useForm } from "react-hook-form"

import * as RemoteData from "@/lib/remote-data"
import { analytics } from "@/api/analytics"

import { Topbar } from "@/components/topbar"
import { Centered as Header } from "@/components/header"

import * as Form from "@/components/form"
import {
  AngryIcon,
  FrownIcon,
  LaughIcon,
  MehIcon,
  SmileIcon,
  StarIcon,
} from "lucide-react"
import { generateFeedbackEmail } from "@/utils/email"
import { useEnvUnsafe } from "@/stores/env"
import { sendEmail } from "@/api/endpoints/communications/messages"

type FormValues = {
  feedback: string
  rating: number
  likelihood: string
}

const defaultValues: FormValues = {
  feedback: "",
  rating: 0,
  likelihood: "",
}

export function RateUs() {
  const env = useEnvUnsafe()

  const { control, setValue, handleSubmit } = useForm<FormValues>({
    criteriaMode: "all",
    mode: "onChange",
    shouldUseNativeValidation: true,
    defaultValues,
  })

  type Status = RemoteData.RemoteData<unknown, null>
  const [status, setStatus] = React.useState<Status>(RemoteData.initial)

  async function onSubmit(formValues: FormValues) {
    setStatus(RemoteData.pending)

    analytics.trackEvent("Anonymous Feedback Submitted", {
      Rating: formValues.rating,
      "Likelihood of Recommendation": formValues.likelihood || "Not filled",
      Feedback: formValues.feedback || "Not filled",
    })

    try {
      const about = "Anonymous User Feedback"
      const text = generateFeedbackEmail(formValues)
      const recipients = [
        "hello@plazzaa.com",
        "msenbai@gmail.com",
        "felicity@luminara.io",
      ]

      await sendEmail(env.API_URL, { about, text, recipients })
      setStatus(RemoteData.success(null))
    } catch (error) {
      setStatus(RemoteData.failure(error))
    }
  }

  return (
    <section className="h-svh flex flex-col">
      <Topbar />

      <section className="pt-4 pb-12 flex flex-col gap-12 grow">
        <Header.Root>
          <Header.Title>Rate Us</Header.Title>
          <Header.Subtitle>
            Tell us what you think about Plazzaa!
          </Header.Subtitle>
        </Header.Root>

        <Form.Root
          onSubmit={handleSubmit(onSubmit)}
          className="px-6 grow flex flex-col"
        >
          <div className="flex flex-col grow w-full gap-6">
            <Controller
              name="rating"
              control={control}
              rules={{
                required: {
                  value: true,
                  message: "Required",
                },

                min: { value: 1, message: "Required" },
                max: { value: 5, message: "Out of range" },
              }}
              render={({ field, fieldState }) => {
                const errorMap = Object.values(fieldState.error?.types ?? {})
                const errors = errorMap.filter((e) => typeof e === "string")

                return (
                  <Form.Field.Root className="w-full">
                    <Form.Field.Label htmlFor={field.name}>
                      Rate the App
                    </Form.Field.Label>

                    <input
                      {...field}
                      type="number"
                      id={field.name}
                      className="hidden"
                      disabled={RemoteData.isSuccess(status)}
                    />

                    <div className="flex gap-4 items-center justify-between">
                      <ul className="flex gap-1">
                        {Array(5)
                          .fill(0)
                          .map((_, index) => (
                            <button
                              key={index}
                              type="button"
                              onClick={() => {
                                if (RemoteData.isSuccess(status)) {
                                  return
                                }
                                setValue("rating", index + 1, {
                                  shouldDirty: true,
                                  shouldTouch: true,
                                  shouldValidate: true,
                                })
                              }}
                            >
                              <StarIcon
                                className={
                                  index + 1 <= field.value
                                    ? "text-secondary fill-secondary size-5"
                                    : "text-neutral-200 fill-neutral-200 size-5"
                                }
                              />
                            </button>
                          ))}
                      </ul>
                      <span className="font-sora text-sm text-neutral-500 font-medium">
                        {field.value}.0
                      </span>
                    </div>
                    <Form.Field.Errors errors={errors} />
                  </Form.Field.Root>
                )
              }}
            />

            <Controller
              name="likelihood"
              control={control}
              render={({ field, fieldState }) => {
                const errorMap = Object.values(fieldState.error?.types ?? {})
                const errors = errorMap.filter((e) => typeof e === "string")

                const list = [
                  { icon: AngryIcon, text: "Very Unlikely" },
                  { icon: FrownIcon, text: "Somewhat Unlikely" },
                  { icon: MehIcon, text: "Possibly" },
                  { icon: SmileIcon, text: "Somewhat Likely" },
                  { icon: LaughIcon, text: "Very Likely" },
                ]

                return (
                  <Form.Field.Root>
                    <Form.Field.Label htmlFor={field.name}>
                      How likely are you to recommend Plazzaa?
                    </Form.Field.Label>

                    <input
                      {...field}
                      type="text"
                      id={field.name}
                      className="hidden"
                      disabled={RemoteData.isSuccess(status)}
                    />

                    <div className="flex flex-row justify-between items-center">
                      <ul className="flex flex-row gap-2 items-center">
                        {list.map(({ icon: Icon, text }) => {
                          return (
                            <li key={text}>
                              <button
                                type="button"
                                className="flex flex-col items-center gap-1"
                                onClick={() => {
                                  if (RemoteData.isSuccess(status)) {
                                    return
                                  }
                                  setValue("likelihood", text, {
                                    shouldDirty: true,
                                    shouldTouch: true,
                                    shouldValidate: true,
                                  })
                                }}
                              >
                                <Icon
                                  className={`${field.value === text ? "text-primary/75" : "text-neutral-400"} size-6`}
                                />
                              </button>
                            </li>
                          )
                        })}
                      </ul>

                      <span className="font-sora text-sm text-neutral-500 font-medium">
                        {field.value}
                      </span>
                    </div>

                    <Form.Field.Errors errors={errors} />
                  </Form.Field.Root>
                )
              }}
            />

            <Controller
              name="feedback"
              control={control}
              render={({ field, fieldState }) => {
                const errorMap = Object.values(fieldState.error?.types ?? {})
                const errors = errorMap.filter((e) => typeof e === "string")

                return (
                  <Form.Field.Root>
                    <Form.Field.Label htmlFor={field.name}>
                      Write your review
                    </Form.Field.Label>
                    <Form.Control.TextArea
                      {...field}
                      id={field.name}
                      autoComplete="off"
                      color={fieldState.invalid ? "red" : "neutral"}
                      placeholder="We'd love to hear your thoughts. What did we do well, and what could we improve?"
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
              onFailure: (): ReactNode => <Form.Toast.FeedbackFailure />,
              onSuccess: (): ReactNode => <Form.Toast.FeedbackSuccess />,
            })}

            {RemoteData.fold(status, {
              onInitial: (): ReactNode => <Form.Button.ShareYourFeedback />,
              onPending: (): ReactNode => <Form.Button.Pending />,
              onFailure: (): ReactNode => <Form.Button.TryAgain />,
              onSuccess: (): ReactNode => (
                <Form.Button.Success onClick={() => history.back()} />
              ),
            })}
          </div>
        </Form.Root>
      </section>
    </section>
  )
}
