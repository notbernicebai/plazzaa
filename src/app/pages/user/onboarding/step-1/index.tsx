import { Controller, useForm } from "react-hook-form"

import { Centered as Header } from "@/components/header"

import { Question, Prompt, Choice } from "@/components/recommendations"

import { Form } from "@base-ui-components/react/form"
import { MarsIcon, VenusIcon } from "lucide-react"
import { ButtonBadge } from "@/components/button"
import { useToken } from "@/stores/token"
import { Redirect } from "wouter"

export function Step1() {
  const [token] = useToken()
  type FormValues = { age_range: string; gender: string; city: string }

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  })

  if (token === null) {
    return <Redirect to="/auth/sign-in" replace />
  }

  return (
    <section className="h-svh flex flex-col">
      <section className="px-4 py-6 flex grow">
        <Form
          className="grow flex flex-col gap-16"
          onSubmit={handleSubmit((formValues) => {
            console.log("[submitted]", formValues)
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
                  defaultValue={undefined}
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
                    <Prompt.Title>What's your gender identity?</Prompt.Title>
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
                  defaultValue={undefined}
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
                    <Prompt.Title>What city do you live in?</Prompt.Title>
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
                  defaultValue={undefined}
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
        </Form>
      </section>
    </section>
  )
}
