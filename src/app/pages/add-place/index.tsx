import * as Lucide from "lucide-react"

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

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-row gap-2 items-center">
                    <div className="shrink-0 size-10 bg-neutral-50 rounded-full border-2 border-neutral-500 items-center justify-center flex">
                      <span className="text-sm font-bold text-neutral-800">
                        1
                      </span>
                    </div>
                    <p className="grow text-neutral-800 text-sm font-medium ">
                      Business <br />
                      details
                    </p>
                  </div>

                  <div className="flex flex-row gap-2 items-center">
                    <div className="shrink-0 size-10 bg-neutral-50 rounded-full border-2 border-neutral-500 items-center justify-center flex">
                      <span className="text-sm font-semibold text-neutral-800">
                        2
                      </span>
                    </div>
                    <p className="grow text-neutral-800 text-sm font-medium ">
                      Contact &<br /> address
                    </p>
                  </div>

                  <div className="flex flex-row gap-2 items-center">
                    <div className="shrink-0 size-10 bg-neutral-50 rounded-full border-2 border-neutral-500 items-center justify-center flex">
                      <span className="text-sm font-semibold text-neutral-800">
                        3
                      </span>
                    </div>
                    <p className="grow text-neutral-800 text-sm font-medium">
                      Personal <br /> Information
                    </p>
                  </div>
                </div>
              </header>

              <div className="h-12" />

              <h2 className="text-lg font-bold text-neutral-800 tracking-tight">
                Business details
              </h2>

              <div className="h-10" />

              <div className="flex flex-col gap-4">
                <p className="text-base font-semibold text-neutral-800 tracking-tight">
                  Name
                </p>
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

              <div className="h-10" />

              <div className="flex flex-col gap-4">
                <p className="text-base font-semibold text-neutral-800 tracking-tight">
                  What category does it fall in?
                </p>
                <ul className="flex flex-row flex-wrap gap-2">
                  {["Food", "Activities", "Beauty", "Nightlife", "Stays"].map(
                    (category) => {
                      const Icon = ICONS[category] ?? ICONS["default"]
                      return (
                        <li key={category}>
                          <div className="px-3 py-2 bg-neutral-50 rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border-2 border-neutral-500">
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

              <div className="flex flex-col gap-4">
                <p className="text-base font-semibold text-neutral-800 tracking-tight">
                  Add a photo
                </p>
                <div
                  className="
                      p-3 h-40 rounded-md
                      bg-neutral-50 border-2 border-neutral-400 
                      flex flex-col gap-1 items-center justify-center
                    "
                >
                  <Lucide.ImagePlus className="size-6 stroke-neutral-800" />
                  <p className="text-neutral-800 font-medium text-sm">
                    Upload photo
                  </p>
                </div>
              </div>

              <div className="h-12" />
              <div className="h-px bg-neutral-200" />
              <div className="h-10" />

              <h2 className="text-lg font-bold text-neutral-800 tracking-tight">
                Contact and address
              </h2>

              <div className="h-10" />

              <div className="flex flex-col gap-4">
                <p className="text-base font-semibold text-neutral-800">
                  Street
                </p>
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
                <div className="flex flex-col gap-4">
                  <p className="text-base font-semibold text-neutral-800">
                    Town
                  </p>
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
                <div className="flex flex-col gap-4">
                  <p className="text-base font-semibold text-neutral-800">
                    City
                  </p>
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

              <div className="flex flex-col gap-4">
                <p className="text-base font-semibold text-neutral-800">
                  Phone number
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

              <h2 className="text-lg font-bold text-neutral-800 tracking-tight">
                Personal Information
              </h2>

              <div className="h-10" />

              <div className="flex flex-col gap-4">
                <p className="text-base font-semibold text-neutral-800 tracking-tight">
                  Name
                </p>

                <input
                  required
                  type="text"
                  className="
                    p-3 rounded-md text-sm
                    text-neutral-800 placeholder:text-neutral-600
                    bg-neutral-50 outline-none border-2 border-neutral-400 focus:border-neutral-800
                  "
                />
              </div>

              <div className="h-10" />

              <div className="flex flex-col gap-4">
                <p className="text-base font-semibold text-neutral-800 tracking-tight">
                  Phone number
                </p>

                <input
                  required
                  type="text"
                  className="
                    p-3 rounded-md text-sm
                    text-neutral-800 placeholder:text-neutral-600
                    bg-neutral-50 outline-none border-2 border-neutral-400 focus:border-neutral-800
                  "
                />
              </div>

              <div className="h-10" />

              <div className="flex flex-col gap-4">
                <p className="text-base font-semibold text-neutral-800 tracking-tight">
                  Email address
                </p>

                <input
                  required
                  type="text"
                  className="
                    p-3 rounded-md text-sm
                    text-neutral-800 placeholder:text-neutral-600
                    bg-neutral-50 outline-none border-2 border-neutral-400 focus:border-neutral-800
                  "
                />
              </div>

              <div className="h-10" />

              <p className="font-semibold text-neutral-800 text-base leading-tight">
                Are you an owner, employee, or official representative of this
                place?
              </p>

              <div className="h-4" />

              <div className="flex items-center gap-2">
                <div className="border-2 border-neutral-500 rounded-xs bg-neutral-50 size-5" />
                <p className="text-sm text-neutral-700">
                  Yes! I am a representative.
                </p>
              </div>

              <div className="h-16" />

              <button className="text-sm whitespace-nowrap bg-neutral-900 py-4 px-6 font-medium text-white rounded-s-full rounded-e-full">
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
