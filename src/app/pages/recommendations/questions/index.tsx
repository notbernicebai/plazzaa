import { Page } from "@/components/page"
import * as React from "react"
import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import questionsData from "@/data/recommendations/questions.json"
import { useRecommendationCriteria } from "@/stores/recommendations/criteria"
import { toggle } from "@/utils/recommendations/criteria"
import { analytics } from "@/api/analytics"

// Type definitions based on our JSON structure
type Option = {
  slug: string
  title: string
  categories?: string[]
}

type Question = {
  slug: string
  title: string
  subtitle: string
  multiple: boolean
  optional: boolean
  options: Option[]
}

const questions = questionsData as Question[]

/**
 * Maps our URL-friendly slugs directly to Lucide icons.
 * Aligned with global config where possible.
 */
const ICON_MAPPING: Record<string, Lucide.LucideIcon> = {
  // Theme
  "romantic-date": Lucide.Heart,
  celebration: Lucide.PartyPopper,
  "casual-hangout": Lucide.Coffee,
  "high-energy-night": Lucide.MartiniIcon,
  "quiet-work-relax": Lucide.Laptop,
  "family-fun": Lucide.UsersRound,
  "outdoor-adventure": Lucide.Mountain,
  "self-care": Lucide.Sparkles,

  // Category
  food: Lucide.UtensilsCrossedIcon,
  nightlife: Lucide.MartiniIcon,
  activities: Lucide.MountainIcon,
  beauty: Lucide.Sparkles,
  stays: Lucide.BedSingleIcon,

  // Subcategory
  restaurants: Lucide.Utensils,
  "coffee-shops": Lucide.Coffee,
  "cafes-and-bakeries": Lucide.Coffee,
  "fast-food": Lucide.Utensils,
  "bars-and-lounges": Lucide.GlassWater,
  nightclubs: Lucide.Music,
  "hotels-and-resorts": Lucide.BedSingleIcon,
  "vacation-rentals": Lucide.Home,
  "family-entertainment-centers": Lucide.Gamepad2,
  attractions: Lucide.Map,
  "museums-and-galleries": Lucide.Palette,
  "zoos-and-aquariums": Lucide.Bird,
  "outdoor-activities": Lucide.Trees,
  "arcades-and-gaming-centers": Lucide.Gamepad2,
  "sports-centers": Lucide.Trophy,
  "theme-and-amusement-parks": Lucide.FerrisWheel,
  "live-music-venues": Lucide.Mic2,
  "water-activities": Lucide.WavesLadder,
  "spas-and-wellness-centers": Lucide.Flower2,
  "beauty-salons": Lucide.Scissors,
  "barber-shops": Lucide.Scissors,
  gyms: Lucide.Dumbbell,
  "massage-studios": Lucide.Hand,

  // Features
  "outdoor-seating": Lucide.Trees,
  rooftop: Lucide.Telescope,
  "live-music": Lucide.Music,
  "swimming-pool": Lucide.WavesLadder,
  "wi-fi": Lucide.Wifi,
  "pet-friendly": Lucide.Dog,
  parking: Lucide.CircleParking,

  // Group Size
  solo: Lucide.User,
  small: Lucide.Users,
  medium: Lucide.UsersRound,
  large: Lucide.UsersRound,
}

export function Questions() {
  const [, setLocation] = Wouter.useLocation()
  const [currentStep, setCurrentStep] = React.useState(0)
  const [selected, setSelected] = useRecommendationCriteria()

  const currentQuestion = questions[currentStep]
  const currentResponses = selected.filter((items) =>
    items.includes(currentQuestion.slug),
  )

  function handleBack() {
    if (currentStep === 0) {
      setLocation("/")
      return
    }
    setCurrentStep((s) => s - 1)
  }

  function handleSelect(question: Question, option: Option) {
    setSelected((_criteria) => {
      console.log("prev", selected)
      const toAdd = `${question.slug}:${option.slug}`

      if (question.multiple) {
        const updated = toggle(_criteria, toAdd)
        console.log("next", updated)
        return updated
      }

      const updated = [
        ...selected.filter((item) => !item.includes(question.slug)),
        toAdd,
      ]

      return updated
    })
  }

  function handleAnalytics() {
    const eventName = "#RecommendationsQuestionnaireCompleted"
    const payload = {
      ...Object.fromEntries(selected.map((item) => item.split(":"))),
    }

    analytics.track(eventName, payload, () => {
      console.log("tracking event:", eventName, payload)
    })
  }

  const visibleOptions = React.useMemo(() => {
    switch (currentQuestion.slug) {
      case "subcategory": {
        const categories = selected.filter((items) =>
          items.startsWith("category"),
        )

        if (categories === undefined || categories.length === 0) {
          throw new Error(
            "[recommendations]: can not get subcategory options missing category",
          )
        }

        const [category] = Array.from(categories.values())

        return currentQuestion.options.filter((option) =>
          option.categories?.includes(category.split(":")[1]),
        )
      }
      default: {
        return currentQuestion.options
      }
    }
  }, [currentQuestion, selected])

  if (!currentQuestion) return null

  return (
    <Page>
      <div className="h-8" />

      <div className="px-6 flex justify-between items-center">
        <button
          onClick={() => {
            handleBack()
          }}
          className="flex items-center gap-1"
        >
          <Lucide.ArrowLeft className="stroke-neutral-800 size-3" />
          <span className="tracking-tight text-xs text-neutral-700 font-normal ">
            Previous question
          </span>
        </button>
      </div>

      <div className="h-4" />

      <div className="px-6">
        <header>
          <h1 className="tracking-tight leading-tight font-medium text-2xl text-neutral-900">
            {currentQuestion.title}
          </h1>
        </header>
      </div>

      <div className="h-2" />

      <div className="px-6">
        <p className="text-sm text-neutral-700 leading-relaxed line-clamp-8">
          {currentQuestion.subtitle}
        </p>
      </div>

      <div className="h-6" />

      <div className="px-6">
        <ul className="grid grid-cols-1 divide-y divide-neutral-200">
          {visibleOptions.map((option) => {
            const Icon = ICON_MAPPING[option.slug]
            return (
              <li key={option.slug}>
                <button
                  type="button"
                  onClick={() => handleSelect(currentQuestion, option)}
                  className="w-full flex flex-row py-6 gap-4 items-center"
                >
                  {Icon && <Icon className="size-4 stroke-neutral-900" />}

                  <p className="text-left grow text-sm text-neutral-900 font-medium">
                    {option.title}
                  </p>

                  {currentResponses.find((item) =>
                    item.endsWith(option.slug),
                  ) && <Lucide.Check className="size-4 stroke-neutral-900" />}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="h-8" />

      <div className="grow" />

      <div className="px-6 h-14 bg-neutral-50 sticky bottom-0 w-full border-t border-neutral-200 flex flex-row justify-between items-center">
        <div className="gap-1 flex flex-row justify-center items-center">
          {questions.map((_, index) => {
            return (
              <div
                key={index}
                className={`rounded-full size-3 border ${index <= currentStep ? "border-neutral-600 bg-secondary" : "border-neutral-400 bg-white"}`}
              ></div>
            )
          })}
        </div>

        {currentResponses.length !== 0 ? (
          <button
            onClick={() => {
              if (currentStep < questions.length - 1) {
                setCurrentStep((step) => step + 1)
              } else {
                handleAnalytics()
                setLocation("/recommendations/results")
              }
            }}
            className="w-min px-4 py-2 rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center bg-white border border-neutral-600"
          >
            <span className="whitespace-nowrap text-sm text-neutral-900 font-medium">
              Next
            </span>
            <Lucide.ArrowRight className="stroke-neutral-800 size-3.5" />
          </button>
        ) : currentQuestion.optional ? (
          <button
            onClick={() => {
              if (currentStep < questions.length - 1) {
                setCurrentStep((step) => step + 1)
              } else {
                handleAnalytics()
                setLocation("/recommendations/results")
              }
            }}
            className=""
          >
            <span className="border-b border-neutral-900 whitespace-nowrap text-sm text-neutral-900 font-medium">
              Skip
            </span>
          </button>
        ) : undefined}
      </div>
    </Page>
  )
}
