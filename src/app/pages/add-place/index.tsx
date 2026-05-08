import * as RemoteData from "@/lib/remote-data"
import { Page } from "@/components/page"

import { useBusinesses } from "@/features/business/stores"
import { ICONS } from "@/config"

export default function AddPlace() {
  const businesses = useBusinesses()

  return (
    <Page>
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
        onSuccess: () => {
          return (
            <div className="p-6 flex flex-col">
              <header>
                <h1 className="mb-4 tracking-tight leading-tight font-black text-2xl text-neutral-900">
                  Add a place
                </h1>

                <div className="grid grid-cols-2 gap-2">
                  <div className="flex flex-row gap-2 items-center">
                    <div className="shrink-0 size-10 bg-neutral-50 rounded-full border-2 border-neutral-500 items-center justify-center flex">
                      <span className="text-sm font-bold text-neutral-800">
                        1
                      </span>
                    </div>
                    <p className="grow text-neutral-800 text-base font-medium leading-none">
                      Establishment Overview
                    </p>
                  </div>

                  <div className="flex flex-row gap-2 items-center">
                    <div className="shrink-0 size-10 bg-neutral-50 rounded-full border-2 border-neutral-500 items-center justify-center flex">
                      <span className="text-sm font-semibold text-neutral-600">
                        2
                      </span>
                    </div>
                    <p className="grow text-neutral-800 text-base font-medium leading-none">
                      Contact & address
                    </p>
                  </div>
                </div>
              </header>

              <div className="h-12" />

              <h2 className="text-lg font-semibold text-neutral-800 tracking-tight">
                Establishment overview
              </h2>

              <div className="h-10" />

              <div className="flex flex-col gap-2">
                <p className="text-sm font-semibold text-neutral-800">Name</p>
                <input
                  required
                  type="text"
                  // placeholder="e.g Zuma Coffee"
                  className="
                    p-3 rounded-md text-sm
                    text-neutral-800 placeholder:text-neutral-600
                    bg-neutral-50 outline-none border-2 border-neutral-400 focus:border-neutral-800
                  "
                />
              </div>

              <div className="h-8" />

              <div className="flex flex-col gap-2">
                <p className="text-sm font-semibold text-neutral-800">
                  Which category best describes this place?
                </p>
                <ul className="flex flex-row flex-wrap gap-2">
                  {["Food", "Activities", "Beauty", "Nightlife", "Stays"].map(
                    (category) => {
                      const Icon = ICONS[category] ?? ICONS["default"]
                      return (
                        <li key={category}>
                          <div className="px-3 py-2 bg-white rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-500">
                            <Icon className="size-4 stroke-neutral-800" />
                            <span className="text-sm text-neutral-800 font-normal">
                              {category}
                            </span>
                          </div>
                        </li>
                      )
                    },
                  )}
                </ul>
              </div>

              <div className="h-10" />

              <div className="flex flex-col gap-2">
                <p className="text-sm font-semibold text-neutral-800">
                  Briefly describe this establishment
                </p>
                <textarea
                  className="
                      p-3 h-48 rounded-md text-sm
                      text-neutral-800 placeholder:text-neutral-600
                      bg-neutral-50 outline-none border-2 border-neutral-400 focus:border-neutral-800
                    "
                />
              </div>

              <div className="h-12" />
              <div className="h-px bg-neutral-200" />
              <div className="h-10" />

              <h2 className="text-lg font-semibold text-neutral-800 tracking-tight">
                Contact and address
              </h2>

              <div className="h-10" />

              <div className="flex flex-col gap-2">
                <p className="text-sm font-semibold text-neutral-800">Street</p>
                <input
                  required
                  type="text"
                  // placeholder="e.g First Ave, Wuse, Abuja"
                  className="
                    p-3 rounded-md text-sm
                    text-neutral-800 placeholder:text-neutral-600
                    bg-neutral-50 outline-none border-2 border-neutral-400 focus:border-neutral-800
                  "
                />
              </div>

              <div className="h-8" />

              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-semibold text-neutral-800">Town</p>
                  <input
                    required
                    type="text"
                    // placeholder="e.g Wuse"
                    className="
                      p-3 rounded-md text-sm
                      text-neutral-800 placeholder:text-neutral-600
                      bg-neutral-50 outline-none border-2 border-neutral-400 focus:border-neutral-800
                    "
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-semibold text-neutral-800">City</p>
                  <input
                    required
                    type="text"
                    // placeholder="e.g Abuja"
                    className="
                      p-3 rounded-md text-sm
                      text-neutral-800 placeholder:text-neutral-600
                      bg-neutral-50 outline-none border-2 border-neutral-400 focus:border-neutral-800
                    "
                  />
                </div>
              </div>

              <div className="h-8" />

              <div className="flex flex-col gap-2">
                <p className="text-sm font-semibold text-neutral-800">
                  Phone Number
                </p>
                <input
                  type="tel"
                  // placeholder="e.g Abuja"
                  className="
                      p-3 rounded-md text-sm
                      text-neutral-800 placeholder:text-neutral-600
                      bg-neutral-50 outline-none border-2 border-neutral-400 focus:border-neutral-800
                    "
                />
              </div>

              <div className="h-12" />
              <div className="h-px bg-neutral-200" />
              <div className="h-10" />

              <p className="font-bold text-neutral-900 text-lg leading-tight">
                Are you an owner, employee, or official representative of this
                place?
              </p>

              <div className="h-8" />

              <div className="flex items-center gap-2">
                <div className="border-2 border-neutral-500 rounded-xs bg-neutral-50 size-5" />
                <p className="text-sm text-neutral-700">
                  Yes! I am a representative.
                </p>
              </div>

              <div className="h-16" />

              <button className="text-sm whitespace-nowrap bg-neutral-900 py-3 px-6 font-medium text-white rounded-s-full rounded-e-full">
                Continue
              </button>

              <div className="h-16" />
            </div>
          )
        },
      })}
    </Page>
  )
}
