import React, { type ReactNode } from "react"
import { useForm } from "react-hook-form"

import * as RemoteData from "@/lib/remote-data"

import { Topbar } from "@/components/topbar"
import { Centered as Header } from "@/components/header"

import * as Form from "@/components/form"

type FormValues = {
  body: string
  rating: number
  score: number
}

const defaultValues = {
  body: "",
  rating: 0,
  score: 0,
}

export function RateUs() {
  const { handleSubmit } = useForm<FormValues>({
    criteriaMode: "all",
    mode: "onChange",
    shouldUseNativeValidation: true,
    defaultValues,
  })

  type Status = RemoteData.RemoteData<unknown, null>
  const [status, setStatus] = React.useState<Status>(RemoteData.initial)

  async function onSubmit(formValues: FormValues) {
    console.log(formValues)

    setStatus(RemoteData.pending)
    setTimeout(() => {
      const success = Math.random() < 0.5

      success
        ? setStatus(RemoteData.success(null))
        : setStatus(RemoteData.failure("unable to send feedback"))
    }, 2000)
  }

  return (
    <section className="h-screen flex flex-col">
      <Topbar />

      <section className="pt-4 pb-12 flex flex-col gap-2 grow">
        <Header.Root>
          <Header.Title>Rate Us</Header.Title>
          <Header.Subtitle>
            Tell us what you think about Plazzaa!
          </Header.Subtitle>
        </Header.Root>

        <Form.Root
          onSubmit={handleSubmit(onSubmit)}
          className="px-6 grow flex flex-col justify-between"
        >
          <div></div>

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
