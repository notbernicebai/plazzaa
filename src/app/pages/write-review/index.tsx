import * as Lucide from "lucide-react"
import * as React from "react"
import * as DayPicker from "react-day-picker"

import * as RemoteData from "@/lib/remote-data"
import { Page } from "@/components/page"
import type { Business, Business as BusinessT } from "@/types/business"

import { useBusinesses } from "@/features/business/stores"
import { ICONS } from "@/config"

export default function Root() {
  const businesses = useBusinesses()

  return (
    <Page>
      {RemoteData.fold3(businesses, {
        onFailure: () => {
          return (
            <div className="h-svh flex items-center justify-center text-sm font-medium text-neutral-800">
              error
            </div>
          )
        },
        onNone: () => {
          return (
            <div className="animate-pulse h-dvh flex items-center justify-center text-sm font-medium text-neutral-800">
              loading
            </div>
          )
        },
        onSuccess: (businesses) => {
          const business = businesses.find((b) => b.name.includes("355"))!
          return (
            <div className="p-6 flex flex-col">
              <header className="mb-6">
                <h1 className="tracking-tight leading-tight font-black text-2xl text-neutral-900">
                  Write a review
                </h1>

                {/* <div className="grid grid-cols-2 gap-x-2 gap-y-4"> */}
                {/*   <div className="flex flex-row gap-2 items-center"> */}
                {/*     <div className="shrink-0 size-10 bg-neutral-50 rounded-full border-2 border-neutral-500 items-center justify-center flex"> */}
                {/*       <span className="text-sm font-bold text-neutral-800"> */}
                {/*         1 */}
                {/*       </span> */}
                {/*     </div> */}
                {/*     <p className="grow text-neutral-800 text-base font-medium leading-none"> */}
                {/*       Establishment Overview */}
                {/*     </p> */}
                {/*   </div> */}
                {/**/}
                {/*   <div className="flex flex-row gap-2 items-center"> */}
                {/*     <div className="shrink-0 size-10 bg-neutral-50 rounded-full border-2 border-neutral-500 items-center justify-center flex"> */}
                {/*       <span className="text-sm font-semibold text-neutral-600"> */}
                {/*         2 */}
                {/*       </span> */}
                {/*     </div> */}
                {/*     <p className="grow text-neutral-800 text-base font-medium leading-none"> */}
                {/*       Contact & address */}
                {/*     </p> */}
                {/*   </div> */}
                {/**/}
                {/*   <div className="flex flex-row gap-2 items-center"> */}
                {/*     <div className="shrink-0 size-10 bg-neutral-50 rounded-full border-2 border-neutral-500 items-center justify-center flex"> */}
                {/*       <span className="text-sm font-semibold text-neutral-600"> */}
                {/*         2 */}
                {/*       </span> */}
                {/*     </div> */}
                {/*     <p className="grow text-neutral-800 text-base font-medium leading-none"> */}
                {/*       Personal Details */}
                {/*     </p> */}
                {/*   </div> */}
                {/* </div> */}
              </header>

              <BusinessPreviewCard business={business} />

              <div className="h-12" />
              <div className="h-px bg-neutral-200" />
              <div className="h-10" />

              {/* <h2 className="text-lg font-semibold text-neutral-800 tracking-tight"> */}
              {/*   Establishment overview */}
              {/* </h2> */}

              {/* <div className="h-10" /> */}

              <div className="flex flex-col gap-4">
                <p className="text-base font-semibold text-neutral-800 tracking-tight">
                  What was the occasion?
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
                  When did you go?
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
                  How big was the group?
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

              <div className="flex flex-col gap-4">
                <p className="text-base font-semibold text-neutral-800 tracking-tight">
                  Rate your experience
                </p>

                <ul className="flex flex-row gap-0.5">
                  <li>
                    <Lucide.Star className="size-8 stroke-neutral-800 fill-secondary" />
                  </li>
                  <li>
                    <Lucide.Star className="size-8 stroke-neutral-800 fill-secondary" />
                  </li>
                  <li>
                    <Lucide.Star className="size-8 stroke-neutral-800 fill-secondary" />
                  </li>
                  <li>
                    <Lucide.Star className="size-8 stroke-neutral-800 fill-white" />
                  </li>
                  <li>
                    <Lucide.Star className="size-8 stroke-neutral-800 fill-white" />
                  </li>
                </ul>
              </div>

              <div className="h-10" />

              <div className="flex flex-col gap-4">
                <p className="text-base font-semibold text-neutral-800 tracking-tight">
                  What did you like?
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
                  What would you improve?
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
                  Any additional comments?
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

              <div className="flex flex-col gap-2">
                <p className="text-sm font-semibold text-neutral-800 tracking-tight">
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

              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-semibold text-neutral-800 tracking-tight">
                    Age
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
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-semibold text-neutral-800 tracking-tight">
                    Gender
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

              <div className="h-10" />

              <div className="flex flex-col gap-2">
                <p className="text-sm font-semibold text-neutral-800 tracking-tight">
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

              <div className="flex flex-col gap-2">
                <p className="text-sm font-semibold text-neutral-800 tracking-tight">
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
            </div>
          )
        },
      })}
    </Page>
  )
}

function BusinessPreviewCard({ business }: { business: BusinessT }) {
  return (
    <article className="border-2 border-neutral-500 rounded-md h-32 grid grid-cols-[min-content_auto] gap-4 p-4">
      <div className="aspect-square bg-neutral-50 border border-neutral-200 h-full rounded-md overflow-hidden relative">
        <img
          src={business.logo}
          className="size-full absolute top-0 left-0 object-cover object-center"
        />
      </div>
      <div className="flex flex-col py-2 justify-center">
        <h3 className="mb-2 text-neutral-800 tracking-tight leading-tight font-medium">
          {business.name}
        </h3>
        <p className="mb-0 text-sm text-neutral-700">{business.street}</p>
        <p className="text-sm text-neutral-700">
          {business.town}, {business.city}
        </p>
      </div>
    </article>
  )
}
