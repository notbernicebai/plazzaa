import Zod from "zod/v4"
import { Controller, useForm } from "react-hook-form"

import * as RemoteData from "@/lib/remote-data"
import * as ProblemDetail from "@/lib/http-problem-detail"
import * as UserStore from "@/api/endpoints/core/userstores/me"

import { Centered as Header } from "@/components/header"

import { Question, Prompt, Choice } from "@/components/recommendations"

import { Form } from "@base-ui-components/react/form"
import { MarsIcon, VenusIcon } from "lucide-react"
import { ButtonBadge } from "@/components/button"
import { useToken } from "@/stores/token"
import { Redirect } from "wouter"
import { useEffect, useState } from "react"
import { useEnvUnsafe } from "@/stores/env"
import type { Deserialized } from "@/utils/kv"

const Schema = Zod.object({
  completion: Zod.number().min(0).max(1),
  formValues: Zod.object({
    age_range: Zod.union([
      Zod.literal("under_18"),
      Zod.literal("18_to_24"),
      Zod.literal("25_to_34"),
      Zod.literal("35_to_45"),
      Zod.literal("45+"),
    ]),
    city: Zod.union([Zod.literal("lagos"), Zod.literal("abuja")]),
    gender: Zod.union([Zod.literal("male"), Zod.literal("female")]),
  }),
})

type OnboardingData = Zod.infer<typeof Schema>
type FormValues = OnboardingData["formValues"]

export function Step1() {
  const { API_URL } = useEnvUnsafe()
  const [token, setToken] = useToken()

  const [store, setStore] = useState<Partial<Deserialized> | null>(null)

  type T = RemoteData.RemoteData<unknown, FormValues | undefined>
  const [defaults, setDefaults] = useState<T>(RemoteData.initial)

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  })

  useEffect(() => {
    if (token === null) {
      return
    }

    let discard = false

    UserStore.get(API_URL, token)
      .then((store) => {
        if (discard) return

        setStore(store)
        const _ = store["user:onboarding:v0"]
        console.log(_)
        if (_ === undefined) {
          setDefaults(RemoteData.success(undefined))
          return
        }

        try {
          const json = JSON.parse(_)
          const onboarding = Schema.parse(json)
          console.log(onboarding)
          setDefaults(RemoteData.success(onboarding.formValues))
        } catch (error) {
          console.error(error)
          setDefaults(RemoteData.success(undefined))
        }
      })
      .catch((error) => {
        if (discard) return

        setDefaults(RemoteData.success(undefined))
        if (ProblemDetail.isProblemDetail(error) && error.status === 401) {
          setToken(null)
        }
      })

    return () => {
      discard = true
    }
  }, [API_URL, token])

  if (token === null) {
    return (
      <Redirect to="/auth/sign-in?redirect=/user/onboarding/step-1" replace />
    )
  }

  return (
    <section className="h-svh flex flex-col">
      <section className="px-4 py-6 flex grow">
        <Form
          className="grow flex flex-col gap-16"
          onSubmit={handleSubmit((formValues) => {
            console.log("[submitted]", formValues)
            if (store === null) {
              console.log("[submit]: store not loaded")
              return
            }

            UserStore.post(API_URL, token, {
              ...store,
              ["user:onboarding:v0"]: JSON.stringify({
                completion: 0.5,
                formValues,
              }),
            })
              .then((store) => {
                console.log("store updated", store)
              })
              .catch((error) => console.error(error))
          })}
        >
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-2">
              <span className="font-sora text-xs text-neutral-600 font-medium">
                Step 1
              </span>
              <div className="h-1 rounded-l-full rounded-r-full bg-primary" />
            </div>
            <button type="submit">
              <div className="flex flex-col items-stretch gap-2">
                <span className="font-sora text-xs text-neutral-400 font-normal text-left">
                  Step 2
                </span>
                <div className="h-1 rounded-l-full rounded-r-full bg-neutral-100" />
              </div>
            </button>
          </div>

          <Header.Root>
            <Header.Title>Let's get you started</Header.Title>
            <Header.Subtitle>Provide your personal details</Header.Subtitle>
          </Header.Root>

          {RemoteData.fold3Unsafe(defaults, {
            onNone: () => {
              return (
                <div className="grow flex flex-col justify-center items-center">
                  <span className="font-sora text-sm text-neutral-400 font-normal animate-pulse">
                    Getting things ready
                  </span>
                </div>
              )
            },
            onSuccess: (defaults) => {
              return (
                <>
                  <div className="grow flex flex-col gap-12">
                    <Question.Root name="age_range">
                      <Question.Index index={1} />

                      <Question.Content>
                        <Question.Prompt>
                          <Prompt.Root>
                            <Prompt.Title>What's your age group?</Prompt.Title>
                            <Prompt.Subtitle>
                              {errors.age_range?.message && (
                                <Prompt.Subtitle>
                                  <span className="text-red-600">
                                    {errors.age_range.message}
                                  </span>
                                </Prompt.Subtitle>
                              )}
                            </Prompt.Subtitle>
                          </Prompt.Root>
                        </Question.Prompt>

                        <Controller
                          name="age_range"
                          control={control}
                          defaultValue={defaults?.["age_range"]}
                          rules={{ required: "Select an option" }}
                          render={({ field }) => {
                            return (
                              <Question.Choices
                                value={field.value}
                                onValueChange={field.onChange}
                              >
                                <Question.Choice value="under_18">
                                  <Choice.Root>
                                    <Choice.Title>Under 18</Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="18_to_24">
                                  <Choice.Root>
                                    <Choice.Title>18 &ndash; 24</Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="25_to_34">
                                  <Choice.Root>
                                    <Choice.Title>24 &ndash; 34</Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="35_to_44">
                                  <Choice.Root>
                                    <Choice.Title>35 &ndash; 44</Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="over_45">
                                  <Choice.Root>
                                    <Choice.Title>45+</Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>
                              </Question.Choices>
                            )
                          }}
                        />
                      </Question.Content>
                    </Question.Root>

                    <Question.Root name="gender">
                      <Question.Index index={2} />

                      <Question.Content>
                        <Question.Prompt>
                          <Prompt.Root>
                            <Prompt.Title>
                              What's your gender identity?
                            </Prompt.Title>
                            <Prompt.Subtitle>
                              {errors.gender?.message && (
                                <Prompt.Subtitle>
                                  <span className="text-red-600">
                                    {errors.gender.message}
                                  </span>
                                </Prompt.Subtitle>
                              )}
                            </Prompt.Subtitle>
                          </Prompt.Root>
                        </Question.Prompt>

                        <Controller
                          name="gender"
                          control={control}
                          defaultValue={defaults?.["gender"]}
                          rules={{ required: "Select an option" }}
                          render={({ field }) => {
                            return (
                              <Question.Choices
                                value={field.value}
                                onValueChange={field.onChange}
                              >
                                <Question.Choice value="female">
                                  <Choice.Root>
                                    <div className="flex flex-row gap-2 items-center justify-center">
                                      <VenusIcon className="size-5" />
                                      <Choice.Title>Female</Choice.Title>
                                    </div>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="male">
                                  <Choice.Root>
                                    <div className="flex flex-row gap-2 items-center justify-center">
                                      <MarsIcon className="size-5" />
                                      <Choice.Title>Male</Choice.Title>
                                    </div>
                                  </Choice.Root>
                                </Question.Choice>
                              </Question.Choices>
                            )
                          }}
                        />
                      </Question.Content>
                    </Question.Root>

                    <Question.Root name="city">
                      <Question.Index index={3} />

                      <Question.Content>
                        <Question.Prompt>
                          <Prompt.Root>
                            <Prompt.Title>
                              What city do you live in?
                            </Prompt.Title>
                            <Prompt.Subtitle>
                              {errors.city?.message && (
                                <Prompt.Subtitle>
                                  <span className="text-red-600">
                                    {errors.city.message}
                                  </span>
                                </Prompt.Subtitle>
                              )}
                            </Prompt.Subtitle>
                          </Prompt.Root>
                        </Question.Prompt>

                        <Controller
                          name="city"
                          control={control}
                          defaultValue={defaults?.["city"]}
                          rules={{ required: "Select an option" }}
                          render={({ field }) => {
                            return (
                              <Question.Choices
                                value={field.value}
                                onValueChange={field.onChange}
                              >
                                <Question.Choice value="abuja">
                                  <Choice.Root>
                                    <Choice.Title>Abuja</Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="lagos">
                                  <Choice.Root>
                                    <Choice.Title>Lagos</Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>
                              </Question.Choices>
                            )
                          }}
                        />
                      </Question.Content>
                    </Question.Root>
                  </div>

                  <ButtonBadge size="lg" color="purple" type="submit">
                    Continue
                  </ButtonBadge>
                </>
              )
            },
          })}
        </Form>
      </section>
    </section>
  )
}
