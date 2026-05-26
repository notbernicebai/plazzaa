export function GenericError() {
  return (
    <div className="grow flex justify-center items-center flex-col gap-2">
      <div className="grow flex justify-center items-center">
        <img
          src="/graphics/rsbckttu.png"
          alt="business not found"
          className="h-44 object-cover rounded-2xl"
        />
      </div>
      <span className="text-neutral-400 text-sm">Something went wrong</span>
    </div>
  )
}
