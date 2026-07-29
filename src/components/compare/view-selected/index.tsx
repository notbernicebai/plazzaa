import * as Lucide from "lucide-react"
import * as Wouter from "wouter"

import { Dialog } from "@base-ui/react"

import { useCompare } from "@/stores/compare"
import { compareDialogHandle } from "./handle"

export function ViewSelected() {
  const compare = useCompare()

  return (
    <>
      <Dialog.Root handle={compareDialogHandle}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 backdrop-blur-xs bg-black/25 z-50" />
          <Dialog.Popup className="z-50 flex flex-col gap-6 p-6 fixed top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-white w-9/10 rounded-2xl">
            <div className="flex flex-col gap-2">
              <Dialog.Title className="text-2xl font-bold">
                Businesses Selected
              </Dialog.Title>

              <Dialog.Description className="text-sm text-neutral-500 font-medium">
                <span className="text-primary">{compare.items.length}/4</span>{" "}
                Businesses Added
              </Dialog.Description>
            </div>

            <Dialog.Close
              className="bg-red-100 rounded-xl p-4 text-red-400 font-medium capitalize w-full text-sm"
              onClick={() => compare.clear()}
            >
              clear all
            </Dialog.Close>

            {0 < compare.items.length && (
              <ul className="flex flex-col gap-6">
                {compare.items.map((item) => {
                  return (
                    <li key={item.id}>
                      <article className="w-full overflow-hidden grid grid-cols-[min-content_auto_min-content] gap-3">
                        <div className="border border-neutral-200 relative rounded-xl size-16 aspect-square">
                          <img
                            loading="lazy"
                            className="object-cover inset-0 rounded-xl absolute aspect-square"
                            src={item.logo}
                            alt={item.name}
                          />
                        </div>
                        <header className="truncate grow flex flex-col justify-center gap-1">
                          <h2 className="text-base font-sora font-semibold text-neutral-700 truncate">
                            {item.name}
                          </h2>

                          <address className="flex justify-start items-center gap-1 truncate">
                            <Lucide.MapPin className="text-neutral-400 size-4" />
                            <span className="text-xs font-sora  text-neutral-400 font-light not-italic truncate">
                              {item.town}, {item.city}
                            </span>
                          </address>
                        </header>
                        <button
                          onClick={() => compare.toggle(item)}
                          className="flex items-center"
                        >
                          <Lucide.Trash2 className="stroke-red-400 size-6" />
                        </button>
                      </article>
                    </li>
                  )
                })}
              </ul>
            )}

            <div className="flex flex-col gap-3">
              <Dialog.Close className="flex flex-col gap-3">
                <div className="flex flex-row items-center justify-center gap-2 bg-white rounded-xl border border-dashed border-primary/30 p-4 text-neutral-400 text-sm font-medium capitalize w-full">
                  <Lucide.Plus className="size-5" />
                  Add Another Business
                </div>
              </Dialog.Close>

              {compare.items.length < 2 ? (
                <div className="text-center bg-neutral-50 border border-neutral-200 border-dashed rounded-xl p-4 text-neutral-300 font-medium capitalize w-full">
                  compare businesses
                </div>
              ) : (
                <Dialog.Close className="flex flex-col gap-3">
                  <Wouter.Link
                    href="/compare/side-by-side"
                    className="text-center bg-primary rounded-xl p-4 text-white font-medium capitalize w-full"
                  >
                    compare businesses
                  </Wouter.Link>
                </Dialog.Close>
              )}
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
      <FloatingButton />
    </>
  )
}

function FloatingButton() {
  const compare = useCompare()
  const [wLocation] = Wouter.useLocation()

  const exclude = [
    "/auth/sign-in",
    "/auth/sign-out",
    "/recommendations/questions",
    "/user/profile",
    "/user/profile/edit",
    "/user/onboarding/step-1",
    "/user/onboarding/step-2",
  ]

  if (exclude.includes(wLocation)) {
    return undefined
  }

  return (
    <div className="bottom-4 right-4 fixed">
      {0 < compare.items.length && (
        <Dialog.Trigger handle={compareDialogHandle}>
          <div className="relative bg-primary rounded-full size-12 flex items-center justify-center shadow-lg">
            <Lucide.GitCompareArrows className="size-6 stroke-white" />
            <span className="size-5 flex items-center justify-center text-xxs font-bold text-primary rounded-full bg-white border border-primary absolute top-0 right-0 -translate-y-1/4 translate-x-1/4">
              {compare.items.length}
            </span>
          </div>
        </Dialog.Trigger>
      )}
    </div>
  )
}
