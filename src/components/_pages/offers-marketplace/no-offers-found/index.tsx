import { useEnvUnsafe } from "@/stores/env"

export function OffersListEmpty() {
  const { APP_ROOT } = useEnvUnsafe()

  return (
    <div className="py-12 flex flex-col items-center justify-center gap-4">
      <img
        src={`${APP_ROOT}/images/offers-cta-graphic.jpg`}
        alt="see our offers"
        className="size-48 rounded-4xl object-cover"
      />
      <header>
        <h3 className="text-lg text-neutral-400 capitalize text-center font-medium">
          no promotions found!
        </h3>
        <p className="text-center text-base text-neutral-400">
          Come back some other time to discover new adventures
        </p>
      </header>
    </div>
  )
}
