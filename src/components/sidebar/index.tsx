import { Dialog } from "@base-ui/react"
import * as Lucide from "lucide-react"
import * as Wouter from "wouter"

import { City } from "@/stores"
import { ICONS } from "@/config"
import { searchDialogHandle } from "../search"
import { useProfile } from "@/stores/user/profile"

import * as RemoteData from "@/lib/remote-data"

export const sidebarDialogHandle = Dialog.createHandle()

export default function SidebarDialog() {
  const [city, setCity] = City.useCity()

  const [profile] = useProfile()

  return (
    <Dialog.Root handle={sidebarDialogHandle}>
      <Dialog.Portal>
        <Dialog.Backdrop className="z-2 fixed inset-0 h-dvh bg-black/30 backdrop-blur-xs">
          <Dialog.Popup className="fixed h-full w-8/10 bg-white flex flex-col">
            <Dialog.Close className="flex justify-end w-full p-4">
              <Lucide.X className="stroke-neutral-800 stroke-3 size-5" />
            </Dialog.Close>

            <Wouter.Link href={`/user/profile`}>
              <Dialog.Close className="contents">
                <Item
                  icon={Lucide.UserRoundCog}
                  title={RemoteData.fold3Unsafe(profile, {
                    onNone: () => "Account",
                    onSuccess: (profile) => `Hi, ${profile.name}`,
                  })}
                />
              </Dialog.Close>
            </Wouter.Link>

            <div className="h-3" />
            <div className="h-px mx-6 bg-neutral-200" />
            <div className="h-3" />

            <div className="">
              <Wouter.Link href={`/user/my-plazzaa`}>
                <Dialog.Close className="contents">
                  <Item icon={Lucide.Birdhouse} title="My Plazzaa" />
                </Dialog.Close>
              </Wouter.Link>

              <Dialog.Close
                className="contents"
                render={<Dialog.Trigger handle={searchDialogHandle} />}
              >
                <Item icon={Lucide.Search} title="Search" />
              </Dialog.Close>

              <Wouter.Link href={`/discover/${city}`}>
                <Dialog.Close className="contents">
                  <Item icon={Lucide.Telescope} title="Discover" />
                </Dialog.Close>
              </Wouter.Link>

              <Wouter.Link href="/add-place">
                <Dialog.Close className="contents">
                  <Item icon={Lucide.MapPinPlus} title="Add a place" />
                </Dialog.Close>
              </Wouter.Link>

              <Wouter.Link href="/write-review">
                <Dialog.Close className="contents">
                  <Item icon={Lucide.Pencil} title="Write a review" />
                </Dialog.Close>
              </Wouter.Link>
            </div>

            <div className="h-3" />
            <div className="h-px mx-6 bg-neutral-200" />
            <div className="h-3" />

            {["Food", "Activities", "Beauty", "Nightlife", "Stays"].map(
              (category) => {
                const Icon = ICONS[category] ?? ICONS["default"]
                return (
                  <Dialog.Close className="contents" key={category}>
                    <Wouter.Link
                      href={`/discover/${city}/categories/${category}`}
                    >
                      <Item icon={Icon} title={category} />
                    </Wouter.Link>
                  </Dialog.Close>
                )
              },
            )}

            <div className="h-3" />
            <div className="h-px mx-6 bg-neutral-200" />
            <div className="h-3" />

            <button
              onClick={() => {
                setCity(city === "Lagos" ? "Abuja" : "Lagos")
                // sidebarDialogHandle.close()
              }}
            >
              <Item
                icon={Lucide.MapPinned}
                title={`${city}, Nigeria`}
                iconOther={Lucide.ArrowRightLeft}
              />
            </button>

            <div className="p-2 mt-auto font-semibold tracking-tight text-xs text-neutral-600 flex items-center justify-center gap-1">
              {__APP_CODENAME__}/{__APP_VERSION__}
            </div>
          </Dialog.Popup>
        </Dialog.Backdrop>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function Item({
  icon: Icon,
  iconOther: IconOther,
  title,
}: {
  icon: Lucide.LucideIcon
  iconOther?: Lucide.LucideIcon
  title: string
}) {
  return (
    <div className="flex items-center justify-start px-6 py-4 gap-4">
      <div className="">
        <Icon className="size-4.5 stroke-neutral-800" />
      </div>
      <p className="font-medium text-sm tracking-tight text-neutral-800 leading-none">
        {title}
      </p>
      <div className="grow" />
      {IconOther && (
        <div className="">
          <IconOther className="size-4.5 stroke-neutral-800" />
        </div>
      )}
    </div>
  )
}
