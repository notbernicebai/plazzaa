import Zod from "zod/v4"
import { Controller, useForm } from "react-hook-form"

import * as RemoteData from "@/lib/remote-data"
import * as ProblemDetail from "@/lib/http-problem-detail"
import * as UserStore from "@/api/endpoints/core/userstores/me"

import { Centered as Header } from "@/components/header"

import { Question, Prompt, Choice } from "@/components/recommendations"

import * as Form from "@/components/form"
import { Form as BaseUIForm } from "@base-ui-components/react/form"
import { useToken } from "@/stores/token"
import { Link, Redirect, useSearchParams } from "wouter"
import { useEffect, useState, type ReactNode } from "react"
import { useEnvUnsafe } from "@/stores/env"
import type { Deserialized } from "@/utils/kv"

const Schema = Zod.object({
  completion: Zod.number().min(0).max(1),
  formValues: Zod.object({
    what_is_your_social_vibe: Zod.union([
      Zod.literal("quiet_and_cozy"),
      Zod.literal("vibrant_and_social"),
      Zod.literal("outdoor_and_nature"),
      Zod.literal("flexible"),
    ]),
    what_are_your_preferred_activities: Zod.array(
      Zod.union([
        Zod.literal("brunch_or_cafes"),
        Zod.literal("nightlife_and_bars"),
        Zod.literal("wellness"),
        Zod.literal("dining_out"),
        Zod.literal("movies_or_shows"),
        Zod.literal("fitness_and_gyms"),
        Zod.literal("romantic_dates"),
        Zod.literal("studying_or_working_remotely"),
        Zod.literal("events_or_concerts"),
        Zod.literal("group_hangouts"),
      ]),
    ),
    what_are_your_preferred_locations: Zod.array(
      Zod.union([
        Zod.literal("abuja"),
        Zod.literal("lagos_island"),
        Zod.literal("lagos_mainland"),
      ]),
    ),
    do_you_want_kid_friendly_suggestions: Zod.union([
      Zod.literal("yes"),
      Zod.literal("no"),
      Zod.literal("sometimes_depends_on_the_day"),
    ]),
    what_are_you_here_for: Zod.array(
      Zod.union([
        Zod.literal("discover_new_places"),
        Zod.literal("plan_hangout_with_friends"),
        Zod.literal("get_personalized_recommendations"),
        Zod.literal("find_verified_services"),
        Zod.literal("see_exclusive_deals_and_offers"),
      ]),
    ),
  }),
})

type OnboardingData = Zod.infer<typeof Schema>
type FormValues = OnboardingData["formValues"]

export function Step2() {
  const [params] = useSearchParams()
  const redirect = params.get("redirect") ?? "/discover/"
  const { API_URL } = useEnvUnsafe()
  const [token, setToken] = useToken()

  type S = RemoteData.RemoteData<unknown, Partial<Deserialized>>
  const [store, setStore] = useState<S>(RemoteData.initial)

  type Status = RemoteData.RemoteData<unknown, unknown>
  const [status, setStatus] = useState<Status>(RemoteData.initial)

  const defaults = RemoteData.map(store, (store) => {
    return Object.entries(store)
      .filter(([key]) => key.startsWith("user:onboarding:v0.0.0:step_2"))
      .reduce((prev, [key, value]) => {
        if (value === undefined || value === "false") {
          return prev
        }

        const question = key.replace("user:onboarding:v0.0.0:step_2:", "")

        return { ...prev, [question as keyof FormValues]: JSON.parse(value) }
      }, {} as Partial<FormValues>)
  })

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  })

  useEffect(() => {
    if (token === null) return

    let discard = false

    UserStore.get(API_URL, token)
      .then((store) => {
        if (discard) return
        setStore(RemoteData.success(store))
      })
      .catch((error) => {
        if (discard) return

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
      <Redirect to="/auth/sign-in?redirect=/user/onboarding/step-2" replace />
    )
  }

  if (RemoteData.isSuccess(status)) {
    return <Redirect to={redirect} />
  }

  return (
    <section className="h-svh flex flex-col">
      <section className="px-4 py-6 flex grow">
        <BaseUIForm
          className="grow flex flex-col gap-16"
          onSubmit={handleSubmit((formValues) => {
            RemoteData.map(store, (store) => {
              const updates = Object.entries(formValues).map(([key, value]) => {
                return [
                  `user:onboarding:v0.0.0:step_2:${key}`,
                  JSON.stringify(value),
                ]
              })

              const newStore = {
                ...store,
                "user:onboarding:v0.0.0:completion_status": JSON.stringify(1),
                ...Object.fromEntries(updates),
              }

              setStatus(RemoteData.pending)

              UserStore.post(API_URL, token, newStore)
                .then(() => {
                  setStore(newStore)
                  setStatus(RemoteData.success(null))
                })
                .catch((error) => {
                  setStatus(RemoteData.failure(error))
                })
            })
          })}
        >
          <div className="grid grid-cols-2 gap-2">
            <Link href="/user/onboarding/step-1">
              <div className="flex flex-col items-stretch gap-2">
                <span className="font-sora text-xs text-neutral-400 font-normal text-left">
                  Step 1
                </span>
                <div className="h-1 rounded-l-full rounded-r-full bg-neutral-100" />
              </div>
            </Link>
            <div className="flex flex-col gap-2">
              <span className="font-sora text-xs text-neutral-600 font-medium">
                Step 2
              </span>
              <div className="h-1 rounded-l-full rounded-r-full bg-primary" />
            </div>
          </div>

          <Header.Root>
            <Header.Title>You're almost done</Header.Title>
            <Header.Subtitle>What are your preferences?</Header.Subtitle>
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
                    <Question.Root name="what_is_your_social_vibe">
                      <Question.Index index={4} />

                      <Question.Content>
                        <Question.Prompt>
                          <Prompt.Root>
                            <Prompt.Title>
                              What's your vibe / Activity preference?
                            </Prompt.Title>
                            <Prompt.Subtitle>
                              {errors.what_is_your_social_vibe?.message && (
                                <Prompt.Subtitle>
                                  <span className="text-red-600">
                                    {errors.what_is_your_social_vibe.message}
                                  </span>
                                </Prompt.Subtitle>
                              )}
                            </Prompt.Subtitle>
                          </Prompt.Root>
                        </Question.Prompt>

                        <Controller
                          name="what_is_your_social_vibe"
                          control={control}
                          defaultValue={defaults?.["what_is_your_social_vibe"]}
                          rules={{ required: "Select an option" }}
                          render={({ field }) => {
                            return (
                              <Question.Choices
                                value={field.value}
                                onValueChange={field.onChange}
                              >
                                <Question.Choice value="quiet_and_cozy">
                                  <Choice.Root>
                                    <Choice.Title>
                                      I prefer quiet, cozy places
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="vibrant_and_social">
                                  <Choice.Root>
                                    <Choice.Title>
                                      I like vibrant and social spaces
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="outdoor_and_nature">
                                  <Choice.Root>
                                    <Choice.Title>
                                      I enjoy outdoor / nature spots
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="flexible">
                                  <Choice.Root>
                                    <Choice.Title>
                                      I'm flexible &mdash; depeneds on my mood
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>
                              </Question.Choices>
                            )
                          }}
                        />
                      </Question.Content>
                    </Question.Root>

                    <Question.Root name="what_are_your_preferred_activities">
                      <Question.Index index={5} />

                      <Question.Content>
                        <Question.Prompt>
                          <Prompt.Root>
                            <Prompt.Title>
                              What are your preferred activities?
                            </Prompt.Title>
                            <Prompt.Subtitle>
                              {errors.what_are_your_preferred_activities
                                ?.message ? (
                                <span className="text-red-600">
                                  {
                                    errors.what_are_your_preferred_activities
                                      .message
                                  }
                                </span>
                              ) : (
                                <span>Select as many options that apply</span>
                              )}
                            </Prompt.Subtitle>
                          </Prompt.Root>
                        </Question.Prompt>

                        <Controller
                          name="what_are_your_preferred_activities"
                          control={control}
                          defaultValue={
                            defaults?.["what_are_your_preferred_activities"] ??
                            []
                          }
                          rules={{ required: "Select one or more options" }}
                          render={({ field }) => {
                            return (
                              <Question.Choices
                                value={field.value}
                                onValueChange={field.onChange}
                                multiple
                              >
                                <Question.Choice value="brunch_or_cafes">
                                  <Choice.Root>
                                    <Choice.Title>Brunch or Cafes</Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="nightlife_and_bars">
                                  <Choice.Root>
                                    <Choice.Title>
                                      Nightlife and Bars
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="wellness">
                                  <Choice.Root>
                                    <Choice.Title>
                                      Wellness (Spa. massage, skincare)
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="dining_out">
                                  <Choice.Root>
                                    <Choice.Title>Dining Out</Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="movies_or_shows">
                                  <Choice.Root>
                                    <Choice.Title>Movies or Shows</Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="fitness_and_gyms">
                                  <Choice.Root>
                                    <Choice.Title>
                                      Fitness and Gyms
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="romantic_dates">
                                  <Choice.Root>
                                    <Choice.Title>Romantic Dates</Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="group_hangouts">
                                  <Choice.Root>
                                    <Choice.Title>Group Hangouts</Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="events_or_concerts">
                                  <Choice.Root>
                                    <Choice.Title>
                                      Events or Concerts
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="studying_or_working_remotely">
                                  <Choice.Root>
                                    <Choice.Title>
                                      Studying or Working Remotely
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>
                              </Question.Choices>
                            )
                          }}
                        />
                      </Question.Content>
                    </Question.Root>

                    <Question.Root name="what_are_your_preferred_locations">
                      <Question.Index index={6} />

                      <Question.Content>
                        <Question.Prompt>
                          <Prompt.Root>
                            <Prompt.Title>
                              What are your preferred locations?
                            </Prompt.Title>
                            <Prompt.Subtitle>
                              {errors.what_are_your_preferred_activities
                                ?.message ? (
                                <span className="text-red-600">
                                  {
                                    errors.what_are_your_preferred_activities
                                      .message
                                  }
                                </span>
                              ) : (
                                <span>Select as many options that apply</span>
                              )}
                            </Prompt.Subtitle>
                          </Prompt.Root>
                        </Question.Prompt>

                        <Controller
                          name="what_are_your_preferred_locations"
                          control={control}
                          defaultValue={
                            defaults?.["what_are_your_preferred_locations"] ??
                            []
                          }
                          rules={{
                            required: "Select as many an options that apply",
                          }}
                          render={({ field }) => {
                            return (
                              <Question.Choices
                                value={field.value}
                                onValueChange={field.onChange}
                                multiple
                              >
                                <Question.Choice value="abuja">
                                  <Choice.Root>
                                    <Choice.Title>Abuja</Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="lagos_mainland">
                                  <Choice.Root>
                                    <Choice.Title>
                                      Lagos (Mainland)
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="lagos_island">
                                  <Choice.Root>
                                    <Choice.Title>Lagos (Island)</Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>
                              </Question.Choices>
                            )
                          }}
                        />
                      </Question.Content>
                    </Question.Root>

                    <Question.Root name="do_you_want_kid_friendly_suggestions">
                      <Question.Index index={7} />

                      <Question.Content>
                        <Question.Prompt>
                          <Prompt.Root>
                            <Prompt.Title>
                              Do you want kid-friendly suggestions
                            </Prompt.Title>
                            <Prompt.Subtitle>
                              {errors.do_you_want_kid_friendly_suggestions
                                ?.message && (
                                <span className="text-red-600">
                                  {
                                    errors.do_you_want_kid_friendly_suggestions
                                      .message
                                  }
                                </span>
                              )}
                            </Prompt.Subtitle>
                          </Prompt.Root>
                        </Question.Prompt>

                        <Controller
                          name="do_you_want_kid_friendly_suggestions"
                          control={control}
                          defaultValue={
                            defaults?.["do_you_want_kid_friendly_suggestions"]
                          }
                          rules={{ required: "Select an option" }}
                          render={({ field }) => {
                            return (
                              <Question.Choices
                                value={field.value}
                                onValueChange={field.onChange}
                              >
                                <Question.Choice value="yes">
                                  <Choice.Root>
                                    <Choice.Title>
                                      Yes, show me kid-friendly places
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="no">
                                  <Choice.Root>
                                    <Choice.Title>
                                      No, not necessary
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="sometimes_depends_on_the_day">
                                  <Choice.Root>
                                    <Choice.Title>
                                      Sometimes &mdash; Depends on the day
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>
                              </Question.Choices>
                            )
                          }}
                        />
                      </Question.Content>
                    </Question.Root>

                    <Question.Root name="what_are_you_here_for">
                      <Question.Index index={8} />

                      <Question.Content>
                        <Question.Prompt>
                          <Prompt.Root>
                            <Prompt.Title>What are you here for?</Prompt.Title>
                            <Prompt.Subtitle>
                              {errors.what_are_you_here_for?.message ? (
                                <span className="text-red-600">
                                  {errors.what_are_you_here_for.message}
                                </span>
                              ) : (
                                <span>Select as many options that apply</span>
                              )}
                            </Prompt.Subtitle>
                          </Prompt.Root>
                        </Question.Prompt>

                        <Controller
                          name="what_are_you_here_for"
                          control={control}
                          defaultValue={
                            defaults?.["what_are_you_here_for"] ?? []
                          }
                          rules={{
                            required: "Select as many an options that apply",
                          }}
                          render={({ field }) => {
                            return (
                              <Question.Choices
                                value={field.value}
                                onValueChange={field.onChange}
                                multiple
                              >
                                <Question.Choice value="discover_new_places">
                                  <Choice.Root>
                                    <Choice.Title>
                                      Discover new places in my city
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="plan_hangout_with_friends">
                                  <Choice.Root>
                                    <Choice.Title>
                                      Plan hangout with friends
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="get_personalized_recommendations">
                                  <Choice.Root>
                                    <Choice.Title>
                                      Get personalized recommendations
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>

                                <Question.Choice value="Find verified services">
                                  <Choice.Root>
                                    <Choice.Title>
                                      See exclusive deals and offers
                                    </Choice.Title>
                                  </Choice.Root>
                                </Question.Choice>
                              </Question.Choices>
                            )
                          }}
                        />
                      </Question.Content>
                    </Question.Root>
                  </div>
                  {RemoteData.fold(status, {
                    onInitial: (): ReactNode => <Form.Button.Done />,
                    onPending: (): ReactNode => <Form.Button.Pending />,
                    onFailure: (): ReactNode => <Form.Button.TryAgain />,
                    onSuccess: (): ReactNode => <></>,
                  })}
                </>
              )
            },
          })}
        </BaseUIForm>
      </section>
    </section>
  )
}
