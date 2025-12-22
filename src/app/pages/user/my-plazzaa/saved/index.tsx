import { type ReactNode } from "react"

import { useBusinesses } from "@/features/business/stores"

import * as RemoteData from "@/lib/remote-data"

import * as Business from "@/features/business/components"
import * as Breadcrumbs from "@/components/breadcrumbs"
import * as Scroll from "@/components/scroll"

import { Topbar } from "@/components/topbar"
import { WithControls as Header } from "@/components/header"

import { useSavedBusinesses } from "@/stores/user/saved/business"
import { XIcon } from "lucide-react"

export function Saved() {
  const businesses = useBusinesses()
  const savedIds = useSavedBusinesses()

  const savedBusinesses = RemoteData.bind(savedIds, (ids) => {
    return RemoteData.bind(businesses, (businesses) => {
      return RemoteData.of(businesses.filter((b) => ids.includes(b.id)))
    })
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
              Saved
            </Breadcrumbs.Crumb>
          </Breadcrumbs.Root>

          <Header.Root>
            <Header.Content>
              <Header.Title>Saved Businesses</Header.Title>
              <Header.Subtitle>
                {RemoteData.fold3Unsafe(savedBusinesses, {
                  onNone: (): ReactNode => <Header.Skeleton.Subtitle />,
                  onSuccess: (businesses): ReactNode => {
                    return (
                      <>
                        <span className="font-semibold">
                          {businesses.length}
                        </span>
                        <span> businesses saved </span>
                      </>
                    )
                  },
                })}
              </Header.Subtitle>
            </Header.Content>
          </Header.Root>
        </div>

        {RemoteData.fold3Unsafe(savedBusinesses, {
          onNone: (): React.ReactNode => {
            return <Business.Skeleton.CardGrid />
          },
          onSuccess: (businesses): React.ReactNode => {
            if (businesses.length === 0) {
              return (
                <section className="grow px-8 py-6 flex flex-col items-center justify-center gap-2">
                  <XIcon className="text-neutral-500 size-8" />
                  <h3 className="font-sora font-semibold text-lg text-neutral-600">
                    You haven't saved any businesses
                  </h3>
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
