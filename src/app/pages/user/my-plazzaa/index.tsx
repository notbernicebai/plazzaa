import { Redirect } from "wouter"
import { type ReactNode } from "react"

import * as RemoteData from "@/lib/remote-data"

import { Topbar } from "@/components/topbar"
import * as Business from "@/features/business/components"
import { Centered as Header } from "@/components/header"
import * as Scroll from "@/components/scroll"

import { useToken } from "@/stores/token"
import { useSavedBusinesses } from "@/stores/user/saved/business"
import { useBusinesses } from "@/features/business/stores"
import { Saved } from "./saved"
import { useStore } from "@/stores/user/store"
import { CompleteOnboardingMinimal } from "@/components/card/complete-onboarding"
import { getRecommendedSettingsFromStore } from "@/utils/recommendations"
import { Recommendations } from "./recommendations"

export function MyPlazzaa() {
  const [token] = useToken()
  const [store] = useStore()

  const businesses = useBusinesses()
  const savedIds = useSavedBusinesses()

  const savedBusinesses = RemoteData.bind(savedIds, (ids) => {
    return RemoteData.bind(businesses, (businesses) => {
      return RemoteData.of(businesses.filter((b) => ids.includes(b.id)))
    })
  })

  const completedOnboarding = RemoteData.map(store, (store) => {
    const completionStatus = store["user:onboarding:v0.0.0:completion_status"]
    return completionStatus === "1"
  })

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

  if (token === null) {
    return <Redirect to="/auth/sign-in?redirect=/user/my-plazzaa" replace />
  }

  return (
    <section className="h-svh flex flex-col">
      <Topbar />
      <Scroll.Auto.Top />
      <Scroll.Button.Top />

      <section className="p-4 flex flex-col gap-2">
        <div className="flex flex-col justify-center items-center gap-2">
          <Header.Root>
            <Header.Title>My Plazzaa</Header.Title>
            <Header.Subtitle>
              Your personal hub for everything Plazzaa.
            </Header.Subtitle>
          </Header.Root>
        </div>

        <div className="h-4" />

        <div className="flex flex-col gap-6">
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
            onNone: (): ReactNode => <Business.Skeleton.GroupList />,
            onSuccess: (recommended): ReactNode => {
              if (recommended === null || recommended.length === 0) return <></>

              return (
                <Business.Group
                  name="Recommendations"
                  businesses={recommended.slice(0, 5)}
                  href="/user/my-plazzaa/recommendations"
                />
              )
            },
          })}

          {RemoteData.fold3Unsafe(savedBusinesses, {
            onNone: (): ReactNode => <Business.Skeleton.GroupList />,
            onSuccess: (saved): ReactNode => {
              if (saved.length === 0) return <></>

              return (
                <Business.Group
                  name="Saved"
                  businesses={saved.slice(0, 5)}
                  href="/user/my-plazzaa/saved"
                />
              )
            },
          })}
        </div>
      </section>
    </section>
  )
}

MyPlazzaa.Saved = Saved
MyPlazzaa.Recommendations = Recommendations
