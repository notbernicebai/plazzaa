import { Dialog } from "@base-ui/react/dialog"
import * as Wouter from "wouter"
import * as Lucide from "lucide-react"

import { useBusinesses } from "@/features/business/stores"
import * as RemoteData from "@/lib/remote-data"
import { ICONS } from "@/config"
import type { BusinessT } from "@/types/business"
import { Autocomplete } from "@base-ui/react/autocomplete"
import { ScrollArea } from "@base-ui/react/scroll-area"
import { Field, Form } from "@base-ui/react"

export const searchDialogHandle = Dialog.createHandle()

export default function SearchDialog() {
  const businesses = useBusinesses()
  const [, setLocation] = Wouter.useLocation()

  return (
    <Dialog.Root handle={searchDialogHandle}>
      <Dialog.Portal>
        <Dialog.Viewport className="z-2 fixed inset-0 h-dvh">
          <Dialog.Backdrop className="fixed inset-0 bg-white h-dvh" />
          <Dialog.Popup className="fixed inset-0 p-4 h-dvh ">
            {RemoteData.fold(businesses, {
              onInitial: () => <></>,
              onFailure: () => {
                return (
                  <div className="h-svh flex items-center justify-center text-sm font-medium text-neutral-800">
                    error
                  </div>
                )
              },
              onPending: () => {
                return (
                  <div className="animate-pulse h-svh flex items-center justify-center text-sm font-medium text-neutral-800">
                    loading
                  </div>
                )
              },
              onSuccess: (businesses) => {
                const picks = businesses.filter((b) => {
                  return b.tags.includes("Plazzaa Picks")
                })

                return (
                  <Form
                    className="h-full"
                    onFormSubmit={(formData) => {
                      setLocation(`/search/results?term=${formData["query"]}`)
                      searchDialogHandle.close()
                    }}
                  >
                    <Field.Root
                      name="query"
                      className="h-full flex flex-col gap-8 group"
                    >
                      <Autocomplete.Root
                        limit={8}
                        items={businesses}
                        itemToStringValue={(item) => item.name}
                        inline
                        required
                        name="query"
                        aria-label="search input"
                      >
                        <div className="flex flex-row border-b border-neutral-700 pb-3">
                          <Dialog.Close className="p-2">
                            <Lucide.ArrowLeft className="size-5 stroke-neutral-700" />
                          </Dialog.Close>
                          <Autocomplete.Input
                            type="text"
                            placeholder="Search"
                            className="border-0 outline-0 grow w-0 text-neutral-800 leading-0"
                          />
                          <Autocomplete.Clear className="p-2" type="reset">
                            <Lucide.X className="size-5 stroke-neutral-700" />
                          </Autocomplete.Clear>

                          <button type="submit" className="p-2">
                            <Lucide.Search className="size-5 stroke-neutral-700" />
                          </button>
                        </div>

                        <ScrollArea.Root className="overflow-hidden grow">
                          <ScrollArea.Viewport className="h-full">
                            <ScrollArea.Content>
                              <div className="group-has-data-filled:hidden">
                                <Preview recents={businesses} picks={picks} />
                              </div>

                              <div className="hidden group-has-data-filled:flex flex-col gap-4">
                                <Autocomplete.List className="px-2 flex flex-col gap-4">
                                  {(item) => {
                                    return (
                                      <Autocomplete.Item
                                        key={item.id}
                                        value={item}
                                      >
                                        <Wouter.Link
                                          href={`/business/${item.id}`}
                                        >
                                          <Dialog.Close>
                                            <BusinessCard business={item} />
                                          </Dialog.Close>
                                        </Wouter.Link>
                                      </Autocomplete.Item>
                                    )
                                  }}
                                </Autocomplete.List>

                                <div className="px-2 flex flex-col gap-4">
                                  <button
                                    type="submit"
                                    className="grid grid-cols-[56px_auto] gap-4 text-left"
                                  >
                                    <div className="bg-neutral-50 rounded-full relative overflow-hidden aspect-square border border-neutral-200 flex items-center justify-center">
                                      <Lucide.Search className="stroke-neutral-800 size-5" />
                                    </div>

                                    <div className="py-2 flex flex-col justify-center gap-1.5">
                                      <p className="text-sm text-neutral-800 font-semibold line-clamp-2 leading-tight tracking-tight">
                                        See all results for "
                                        <Autocomplete.Value />"
                                      </p>
                                    </div>
                                  </button>

                                  <Wouter.Link
                                    href="/add-business"
                                    className="grid grid-cols-[56px_auto] gap-4"
                                  >
                                    <div className="bg-neutral-50 rounded-full relative overflow-hidden aspect-square border border-neutral-200 flex items-center justify-center">
                                      <Lucide.MapPinPlus className="stroke-neutral-800 size-5" />
                                    </div>

                                    <div className="py-2 flex flex-col justify-center gap-1.5">
                                      <p className="text-sm text-neutral-800 font-semibold line-clamp-2 leading-tight tracking-tight">
                                        Add a missing business
                                      </p>
                                    </div>
                                  </Wouter.Link>
                                </div>
                              </div>
                            </ScrollArea.Content>
                          </ScrollArea.Viewport>
                        </ScrollArea.Root>
                      </Autocomplete.Root>
                    </Field.Root>
                  </Form>
                )
              },
            })}
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function BusinessCard({ business }: { business: BusinessT }) {
  const CategoryIcon = ICONS[business.category] ?? ICONS["default"]

  return (
    <div className="grid grid-cols-[56px_auto] gap-4">
      <div className="bg-neutral-50 rounded-full relative overflow-hidden aspect-square border border-neutral-800">
        <img
          src={business.logo}
          alt={business.name}
          className="object-cover object-center top-0 left-0 size-full"
        />
      </div>

      <div className="text-left py-2 flex flex-col justify-center gap-1.5">
        <p className="text-sm text-neutral-800 font-semibold line-clamp-2 leading-tight tracking-tight">
          {business.name}
        </p>
        <div className="flex flex-row items-center gap-1 mb-1">
          <div className="flex gap-0.5 items-center">
            <CategoryIcon className="shrink-0 size-3 stroke-neutral-700" />
            <p className="leading-none text-xs font-medium text-neutral-700">
              {business.category}
            </p>
          </div>

          <Lucide.CircleSmall className="size-2 stroke-neutral-700 fill-neutral-700" />

          <div className="flex gap-0.5 items-center">
            <Lucide.MapPinned className="shrink-0 size-3 stroke-neutral-700" />
            <p className="leading-none text-xs font-medium text-neutral-700 whitespace-nowrap">
              {business.town}, {business.city}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function Preview({
  recents,
  picks,
}: {
  recents: readonly BusinessT[]
  picks: readonly BusinessT[]
}) {
  return (
    <div className="flex flex-col gap-8">
      <div className="px-2">
        <h3 className="mb-4 text-sm font-semibold text-neutral-800 tracking-tight">
          Suggestions
        </h3>

        <ul className="flex flex-row flex-wrap gap-x-1 gap-y-2">
          {[
            "Hidden Gems",
            "Budget Friendly",
            "Self-Care",
            "Date Night",
            "Family Fun",
          ].map((option) => {
            return (
              <li key={option}>
                <Dialog.Close className="contents">
                  <Wouter.Link href={`/search/results?tag=${option}`}>
                    <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-700">
                      <span className="text-sm text-neutral-800 font-medium">
                        {option}
                      </span>
                    </div>
                  </Wouter.Link>
                </Dialog.Close>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="px-2">
        <h3 className="mb-4 text-sm font-semibold text-neutral-800 tracking-tight">
          Our picks
        </h3>

        <ul className="flex flex-col gap-4">
          {picks.slice(0, 3).map((business) => {
            return (
              <li key={business.id}>
                <Dialog.Close className="contents">
                  <Wouter.Link href={`/business/${business.id}`}>
                    <BusinessCard business={business} />
                  </Wouter.Link>
                </Dialog.Close>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="px-2">
        <h3 className="mb-4 text-sm font-semibold text-neutral-800 tracking-tight">
          Recently Viewed
        </h3>

        <ul className="flex flex-col gap-4">
          {recents.slice(0, 3).map((business) => {
            return (
              <li key={business.id}>
                <Dialog.Close className="contents">
                  <Wouter.Link href={`/business/${business.id}`}>
                    <BusinessCard business={business} />
                  </Wouter.Link>
                </Dialog.Close>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
