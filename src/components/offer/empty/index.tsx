export function Empty() {
  return (
    <div className="flex justify-center items-center flex-col gap-2 pt-4">
      <div className="flex justify-center items-center">
        <img
          src="/graphics/rsbckttu.png"
          alt="no items on offer"
          className="h-44 object-cover rounded-2xl"
        />
      </div>
      <span className="text-neutral-400 text-sm">No offers available</span>
    </div>
  )
}
