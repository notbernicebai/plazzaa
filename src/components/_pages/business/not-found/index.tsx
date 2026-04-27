export function NotFound() {
  return (
    <div className="flex justify-center items-center flex-col gap-2">
      <div className="flex justify-center items-center">
        <img
          src="/graphics/rsbckttu.png"
          alt="business not found"
          className="h-44 object-cover rounded-2xl"
        />
      </div>
      <span className="text-neutral-400 text-sm">Business not found</span>
    </div>
  )
}
