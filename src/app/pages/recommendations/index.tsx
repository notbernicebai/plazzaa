import { Form } from "@base-ui-components/react/form"
import {
  BabyIcon,
  BrainIcon,
  EyeClosedIcon,
  PartyPopperIcon,
  RoseIcon,
  UserRoundIcon,
  UsersRoundIcon,
} from "lucide-react"
import { Controller, useForm } from "react-hook-form"

import * as Scroll from "@/components/scroll"
import { Topbar } from "@/components/topbar"
import { Button, Question, Prompt, Choice } from "@/components/recommendations"
import React from "react"
import { useLocation } from "wouter"

export { Picks } from "./picks"
export { Filters as PicksFilters } from "./picks/filters"

export function Recommendations() {
  const [_, setLocation] = useLocation()
  type FormValues = {
    vibe: string[]
    place: string
    mandatory: string[]
    size: string | undefined
    budget: string | undefined
  }

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  })

  const vibe = React.useRef<HTMLDivElement>(null)
  const place = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const options = { behavior: "smooth", block: "center" } as const

    if (errors.vibe !== undefined) {
      vibe.current?.scrollIntoView(options)
      return
    }

    if (errors.place !== undefined) {
      place.current?.scrollIntoView(options)
      return
    }
  }, [JSON.stringify(errors)])

  return (
    <section className="min-h-svh flex flex-col gap-4">
      <Scroll.Auto.Top />

      <Topbar />

      <Form
        className="flex flex-col gap-12 p-4"
        onSubmit={handleSubmit(({ vibe, place }) => {
          const tags = vibe
            .flatMap((vibe) => CONFIG_VIBE[vibe])
            .map((tag) => ["tag", tag])

          const { city, towns } = CONFIG_PLACE[place]

          const params = new URLSearchParams([
            ...tags,
            ["city", city],
            ...towns.map((town) => ["town", town]),
          ])

          setLocation(`/recommendations/picks?${params}`)
        })}
      >
        <Question.Root name="vibe">
          <Question.Index index={1} />

          <Question.Content>
            <Question.Prompt>
              <Prompt.Root>
                <Prompt.Title>What's the Vibe/Occasion?</Prompt.Title>
                <Prompt.Subtitle>
                  {errors.vibe?.message ? (
                    <span className="text-red-600">{errors.vibe.message}</span>
                  ) : (
                    <span>Select as many options that apply</span>
                  )}
                </Prompt.Subtitle>
              </Prompt.Root>
            </Question.Prompt>

            <Controller
              name="vibe"
              control={control}
              defaultValue={[]}
              rules={{ required: "Select at least one option" }}
              render={({ field }) => {
                return (
                  <Question.Choices
                    ref={vibe}
                    value={field.value}
                    onValueChange={field.onChange}
                    multiple
                  >
                    <div className="grid grid-cols-2 gap-1">
                      <Question.Choice value="Romantic">
                        <Choice.Vibe
                          icon={RoseIcon}
                          title="Romantic"
                          subtitle="For something special or date nights."
                        />
                      </Question.Choice>

                      <Question.Choice value="Group Fun">
                        <Choice.Vibe
                          icon={UsersRoundIcon}
                          title="Group Fun"
                          subtitle="Great for lively hangout and shared experiences"
                        />
                      </Question.Choice>

                      <Question.Choice value="Family Time">
                        <Choice.Vibe
                          icon={BabyIcon}
                          title="Family Time"
                          subtitle="Safe, fun and kid-friendly picks."
                        />
                      </Question.Choice>

                      <Question.Choice value="Celebrations">
                        <Choice.Vibe
                          icon={PartyPopperIcon}
                          title="Celebrations"
                          subtitle="Great for birthdays and special moments."
                        />
                      </Question.Choice>

                      <Question.Choice value="Me Time">
                        <Choice.Vibe
                          icon={UserRoundIcon}
                          title="Me Time"
                          subtitle="Peaceful spots to unwind solo."
                        />
                      </Question.Choice>

                      <Question.Choice value="Self Care">
                        <Choice.Vibe
                          icon={EyeClosedIcon}
                          title="Self Care"
                          subtitle="Wellness, beauty and pampering options."
                        />
                      </Question.Choice>

                      <Question.Choice value="Work">
                        <Choice.Vibe
                          icon={BrainIcon}
                          title="Work"
                          subtitle="Perfect for focused tasks and productive sessions."
                        />
                      </Question.Choice>
                    </div>
                  </Question.Choices>
                )
              }}
            />
          </Question.Content>
        </Question.Root>

        <Question.Root name="place">
          <Question.Index index={2} />

          <Question.Content>
            <Question.Prompt>
              <Prompt.Root>
                <Prompt.Title>Where are you headed?</Prompt.Title>
                {errors.place?.message && (
                  <Prompt.Subtitle>
                    <span className="text-red-600">{errors.place.message}</span>
                  </Prompt.Subtitle>
                )}
              </Prompt.Root>
            </Question.Prompt>

            <Controller
              name="place"
              control={control}
              rules={{ required: "Select an option" }}
              defaultValue={undefined}
              render={({ field }) => {
                return (
                  <Question.Choices
                    ref={place}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <Question.Choice value="Mainland (Lagos)">
                      <Choice.Root>
                        <Choice.Title>Mainland (Lagos)</Choice.Title>
                      </Choice.Root>
                    </Question.Choice>

                    <Question.Choice value="Island (Lagos)">
                      <Choice.Root>
                        <Choice.Title>Island (Lagos)</Choice.Title>
                      </Choice.Root>
                    </Question.Choice>

                    <Question.Choice value="Abuja">
                      <Choice.Root>
                        <Choice.Title>Abuja</Choice.Title>
                      </Choice.Root>
                    </Question.Choice>
                  </Question.Choices>
                )
              }}
            />
          </Question.Content>
        </Question.Root>

        <Question.Root name="size">
          <Question.Index index={3} />

          <Question.Content>
            <Question.Prompt>
              <Prompt.Root>
                <Prompt.Title>How many people are going?</Prompt.Title>
              </Prompt.Root>
            </Question.Prompt>

            <Controller
              name="size"
              control={control}
              defaultValue={undefined}
              render={({ field }) => {
                return (
                  <Question.Choices
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <Question.Choice value="Just Me">
                      <Choice.Root>
                        <Choice.Title>Just Me</Choice.Title>
                      </Choice.Root>
                    </Question.Choice>

                    <Question.Choice value="Two People">
                      <Choice.Root>
                        <Choice.Title>Two People</Choice.Title>
                      </Choice.Root>
                    </Question.Choice>

                    <Question.Choice value="Small Group">
                      <Choice.Root>
                        <Choice.Title>Small Group</Choice.Title>
                        <Choice.Subtitle>(3-5)</Choice.Subtitle>
                      </Choice.Root>
                    </Question.Choice>

                    <Question.Choice value="Large Group">
                      <Choice.Root>
                        <Choice.Title>Large Group</Choice.Title>
                        <Choice.Subtitle>(over 6)</Choice.Subtitle>
                      </Choice.Root>
                    </Question.Choice>
                  </Question.Choices>
                )
              }}
            />
          </Question.Content>
        </Question.Root>

        <Question.Root name="budget">
          <Question.Index index={4} />

          <Question.Content>
            <Question.Prompt>
              <Prompt.Root>
                <Prompt.Title>What is your budget?</Prompt.Title>
              </Prompt.Root>
            </Question.Prompt>

            <Controller
              name="budget"
              control={control}
              defaultValue={undefined}
              render={({ field }) => {
                return (
                  <Question.Choices
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <Question.Choice value="Affordable">
                      <Choice.Root>
                        <Choice.Title>Affordable</Choice.Title>
                        <Choice.Subtitle>(Under N15,000)</Choice.Subtitle>
                      </Choice.Root>
                    </Question.Choice>

                    <Question.Choice value="Mid-Range">
                      <Choice.Root>
                        <Choice.Title>Mid-Range</Choice.Title>
                        <Choice.Subtitle>(N15,000-N30,000)</Choice.Subtitle>
                      </Choice.Root>
                    </Question.Choice>

                    <Question.Choice value="High-End">
                      <Choice.Root>
                        <Choice.Title>High-End</Choice.Title>
                        <Choice.Subtitle>(Over N30,000)</Choice.Subtitle>
                      </Choice.Root>
                    </Question.Choice>
                  </Question.Choices>
                )
              }}
            />
          </Question.Content>
        </Question.Root>

        <Question.Root name="mandatory">
          <Question.Index index={5} />

          <Question.Content>
            <Question.Prompt>
              <Prompt.Root>
                <Prompt.Title>Select any must haves</Prompt.Title>
                <Prompt.Subtitle>
                  Select any options that may apply
                </Prompt.Subtitle>
              </Prompt.Root>
            </Question.Prompt>

            <Controller
              name="mandatory"
              control={control}
              defaultValue={[]}
              render={({ field }) => {
                return (
                  <Question.Choices
                    value={field.value}
                    onValueChange={field.onChange}
                    multiple
                  >
                    <Question.Choice value="Food Available">
                      <Choice.Root>
                        <Choice.Title>Food Available</Choice.Title>
                      </Choice.Root>
                    </Question.Choice>

                    <Question.Choice value="Parking">
                      <Choice.Root>
                        <Choice.Title>Parking</Choice.Title>
                      </Choice.Root>
                    </Question.Choice>

                    <Question.Choice value="Card Payment">
                      <Choice.Root>
                        <Choice.Title>Card Payment</Choice.Title>
                      </Choice.Root>
                    </Question.Choice>
                  </Question.Choices>
                )
              }}
            />
          </Question.Content>
        </Question.Root>

        <Button.Submit />
      </Form>
    </section>
  )
}

const CONFIG_VIBE: Readonly<Record<string, readonly string[]>> = {
  Romantic: [
    "Date Night",
    "Scenic Views",
    "Instagram Worthy",
    "Arts and Culture",
    "Fine Dining",
  ],
  "Group Fun": [
    "Best for Groups",
    "Live Music",
    "Singles and Mingling",
    "Outdoor Adventure",
    "Celebration",
    "Afrobeats",
    "Sports and Football",
    "Girls Night Out",
    "Vacation",
  ],
  "Family Time": [
    "Family Fun",
    "Outdoor Adventure",
    "Best for Groups",
    "Local Favourites",
    "Kiddies fun",
  ],
  Celebrations: [
    "Celebration",
    "Best for Groups",
    "Live Music",
    "Afrobeats",
    "Girls Night Out",
  ],
  "Me Time": [
    "Arts and Culture",
    "Instagram-Worthy",
    "Scenic Views",
    "Boujee",
    "Local Favourites",
    "Singles and mingling",
    "Spa",
    "Fine Dining",
  ],
  "Self-Care": ["Self-Care", "Spa", "Staycation", "Vacation"],
  Work: ["Cafe", "Remote work", "Workspace"],
}

const CONFIG_PLACE: Readonly<
  Record<string, { city: string; towns: readonly string[] }>
> = {
  "Mainland (Lagos)": {
    city: "Lagos",
    towns: [
      "Ikeja",
      "Yaba",
      "Surulere",
      "Agege",
      "Mushin",
      "Oshodi",
      "Ilupeju",
      "Ifako-Ijaye",
      "Alimosho",
      "Kosofe",
      "Apapa",
      "Ojo",
      "Ajeromi-Ifelodun",
      "Amuwo-Odofin",
      "Shomolu",
      "Gbagada",
      "Maryland",
      "Magodo",
      "Festac",
      "Ogudu",
      "Makoko",
      "Ebute Metta",
      "Iwaya",
      "Onike",
      "Alagomeji",
    ],
  },
  "Island (Lagos)": {
    city: "Lagos",
    towns: [
      "Lagos Island ",
      "Ikoyi",
      "Victoria Island",
      "Lekki ",
      "Ajah",
      "Banana Island",
      "Parkview",
      "Osapa",
      "Agungi",
      "Ikate",
      "Igbo Efon",
      "Abijo",
      "Ajiran",
      "Ibeju-Lekki",
      "Epe",
      "Ilashe",
      "Ibeshe",
      "Imore",
      "Snake Island",
    ].map((item) => item.trim()),
  },
  Abuja: {
    city: "Abuja",
    towns: [
      "Maitama",
      "Wuse 2",
      "Wuse",
      "Central Business District",
      "Jabi",
      "Wuye",
      "Gwarinpa",
      "Asokoro",
      "Garki",
      "Guzape",
      "Utako",
    ],
  },
}
