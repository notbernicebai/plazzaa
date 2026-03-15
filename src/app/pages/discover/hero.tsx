import { Select } from "@base-ui-components/react/select"
import type { PropsWithChildren } from "react"
import { ChevronDownIcon, LoaderCircleIcon } from "lucide-react"

import { useEnvUnsafe } from "@/stores/env"

import * as Logo from "@/components/logo"
import { analytics } from "@/api/analytics"

type HeroProps = {}

export function Root({ children }: PropsWithChildren<HeroProps>) {
  const { APP_ROOT } = useEnvUnsafe()

  return (
    <header className="relative rounded-b-2xl bg-primary">
      <img
        src={`${APP_ROOT}/images/hero-compressed.webp`}
        className="h-full w-full object-cover absolute top-0 left-0 blur-[2px] rounded-b-2xl"
      />
      <div className="relative rounded-b-2xl p-6">{children}</div>
    </header>
  )
}

type SelectCityProps = {
  city: string
  cities: readonly string[]
  handleCityChange: (city: string) => void
}

export function SelectCitySkeleton() {
  return (
    <div className="flex flex-row gap-2 justify-between items-center py-1 px-2 rounded-md bg-white/10 backdrop-blur-xs">
      <div className="font-sora text-xs font-medium text-white px-1">
        <LoaderCircleIcon className="size-5 text-white animate-spin" />
      </div>
      <div>
        <ChevronDownIcon className="text-white size-5" />
      </div>
    </div>
  )
}

export function SelectCity({
  city,
  cities,
  handleCityChange,
}: SelectCityProps) {
  return (
    <Select.Root
      items={cities.map((c) => ({ label: c, value: c }))}
      name="city"
      id="city"
      value={city}
      onValueChange={(value) => {
        analytics.trackEvent("Location Changed", { city })
        if (value === null) {
          throw new Error(
            "[component:SelectCity]: onValueChange 'value' is null",
          )
        }
        handleCityChange(value)
      }}
    >
      <Select.Trigger>
        <div className="flex flex-row gap-2 justify-between items-center py-1 px-2 rounded-md bg-white/10 backdrop-blur-xs">
          <Select.Value className="font-sora text-sm font-medium text-white" />
          <Select.Icon>
            <ChevronDownIcon className="text-white size-5" />
          </Select.Icon>
        </div>
      </Select.Trigger>

      <Select.Portal>
        <Select.Positioner align="start" sideOffset={8}>
          <Select.Popup className="bg-white border-1 border-neutral-300 rounded-lg flex flex-col gap-0">
            {cities.map((city) => {
              return (
                <Select.Item key={city} value={city} className="p-2">
                  <Select.ItemText className="font-sora text-sm text-neutral-600">
                    {city}
                  </Select.ItemText>
                </Select.Item>
              )
            })}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}

export function Preface({ city }: { city: string }) {
  return (
    <div>
      <Logo.Root>
        <Logo.Icon bg="fill-white" letter="fill-primary" size="md" />
        <Logo.Text color="white" size="md" />
      </Logo.Root>

      <div className="h-4" />

      <h1 className="font-sora text-white font-bold text-3xl text-center">
        Find where to go
      </h1>

      <div className="h-4" />

      <p className="font-sora text-white text-center text-base">
        Discover, compare, and explore the best places to eat, relax, and have
        fun in and around {city}
      </p>

      <div className="h-6" />
      <div className="flex justify-center items-center">
        <span className="text-base text-white font-sora font-medium">
          Ready to find your Next Spot?
        </span>
      </div>
    </div>
  )
}
