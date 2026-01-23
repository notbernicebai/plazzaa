import { type ReactNode } from "react"

import { useBusinesses } from "@/features/business/stores"

import * as RemoteData from "@/lib/remote-data"

import * as Business from "@/features/business/components"
import * as Breadcrumbs from "@/components/breadcrumbs"
import * as Scroll from "@/components/scroll"

import { Topbar } from "@/components/topbar"
import { WithControls as Header } from "@/components/header"

import { XIcon } from "lucide-react"
import { useStore } from "@/stores/user/store"
import { getRecommendedSettingsFromStore } from "@/utils/recommendations"
import { CompleteOnboardingMinimal } from "@/components/card/complete-onboarding"

export function Recommendations() {
  const [store] = useStore()
  const businesses = useBusinesses()

  const recommendedSettings = RemoteData.map(
    store,
    getRecommendedSettingsFromStore,
  )

  const recommendedBusinesses = RemoteData.bind(
    recommendedSettings,
    (settings) => {
      if (settings === null) return RemoteData.of(null)

      return RemoteData.bind(businesses, (businesses) => {
        const filtered = businesses
          .filter((b) => b.city === settings.city)
          .filter((b) => {
            return b.tags.some((tag) => settings.tags.includes(tag))
          })

        return RemoteData.of(filtered)
      })
    },
  )

  const completedOnboarding = RemoteData.map(store, (store) => {
    const completionStatus = store["user:onboarding:v0.0.0:completion_status"]
    return completionStatus === "1"
  })

  return (
    <section className="min-h-svh flex flex-col">
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <Topbar />

      <section className="grow p-4 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Breadcrumbs.Root>
            <Breadcrumbs.Crumb href="/user/my-plazzaa">
              My Plazzaa
            </Breadcrumbs.Crumb>
            <Breadcrumbs.Divider />
            <Breadcrumbs.Crumb href="#" active>
              Recommendations
            </Breadcrumbs.Crumb>
          </Breadcrumbs.Root>

          <Header.Root>
            <Header.Content>
              <Header.Title>Just for You</Header.Title>
              <Header.Subtitle>
                {RemoteData.fold3Unsafe(recommendedBusinesses, {
                  onNone: (): ReactNode => <Header.Skeleton.Subtitle />,
                  onSuccess: (): ReactNode => {
                    return <>Curated spots based on your interests.</>
                  },
                })}
              </Header.Subtitle>
            </Header.Content>

            <Header.Control.Root>
              <Header.Control.Settings
                href={`/user/onboarding/step-2?redirect=/user/my-plazzaa/recommendations`}
              />
              <Header.Control.Sort href="#" />
            </Header.Control.Root>
          </Header.Root>
        </div>

        {RemoteData.fold3Unsafe(completedOnboarding, {
          onNone: () => <></>,
          onSuccess: (status) => {
            if (status) return <></>
            return (
              <>
                <CompleteOnboardingMinimal redirect="/user/my-plazzaa" />
              </>
            )
          },
        })}

        {RemoteData.fold3Unsafe(recommendedBusinesses, {
          onNone: (): React.ReactNode => {
            return <Business.Skeleton.CardGrid />
          },
          onSuccess: (businesses): React.ReactNode => {
            if (businesses === null || businesses.length === 0) {
              return (
                <section className="grow px-8 py-6 flex flex-col items-center justify-center gap-2">
                  <XIcon className="text-neutral-500 size-8" />
                  <h3 className="font-sora font-semibold text-lg text-neutral-600 text-center">
                    No matching businesses
                  </h3>
                  <p className="font-sora text-sm text-center text-neutral-400">
                    We couldn't find any businesses that match your specific
                    interests right now. Try exploring the main feed to discover
                    something new.
                  </p>
                </section>
              )
            }

            return <Business.CardGrid businesses={businesses} />
          },
        })}
      </section>
    </section>
  )
}
