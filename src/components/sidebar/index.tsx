import { Dialog } from "@base-ui/react"
import * as Lucide from "lucide-react"
import * as Wouter from "wouter"
import { City } from "@/stores"
import { useProfile } from "@/stores/user/profile"
import * as RemoteData from "@/lib/remote-data"
import { sidebarDialogHandle } from "./handle"

export default function SidebarDialog() {
  const [profile] = useProfile()
  const [city, setCity] = City.useCity()

  return (
    <Dialog.Root handle={sidebarDialogHandle}>
      <Dialog.Portal>
        <Dialog.Backdrop className="z-2 fixed inset-0 h-dvh bg-black/30 backdrop-blur-xs">
          <Dialog.Popup className="fixed h-full w-8/10 bg-white flex flex-col">
            <div className="flex flex-row justify-between items-center p-4">
              <div className="py-1 px-2 font-medium tracking-tight text-xxs text-neutral-400 flex items-center justify-center gap-1 bg-neutral-100 rounded-md">
                {__APP_CODENAME__}/{__APP_VERSION__}
              </div>

              <Dialog.Close className="flex justify-end">
                <Lucide.X className="stroke-neutral-800 stroke-3 size-5" />
              </Dialog.Close>
            </div>

            <div className="h-3" />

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
              <Wouter.Link href="/">
                <Dialog.Close className="contents">
                  <Item icon={Lucide.Birdhouse} title="Home" />
                </Dialog.Close>
              </Wouter.Link>

              <Wouter.Link href={`/discover/${city}`}>
                <Dialog.Close className="contents">
                  <Item icon={Lucide.Telescope} title="Discover" />
                </Dialog.Close>
              </Wouter.Link>

              <Wouter.Link href={`/offers-marketplace/all`}>
                <Dialog.Close className="contents">
                  <Item icon={Lucide.BadgePercent} title="Offers" />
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
            <div className="my-auto" />

            <button
              onClick={() => {
                setCity(city === "Lagos" ? "Abuja" : "Lagos")
              }}
            >
              <Item
                icon={Lucide.MapPinned}
                title={`${city}, Nigeria`}
                iconOther={Lucide.ArrowRightLeft}
              />
            </button>

            <div className="h-3" />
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
    <div className="flex items-center justify-start px-6 py-5 gap-4">
      <div className="">
        <Icon className="size-4.5 stroke-neutral-800" />
      </div>
      <p className="font-semibold text-sm tracking-tight text-neutral-800 leading-none">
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
