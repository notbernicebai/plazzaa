export function Empty() {
  return (
    <div className="flex justify-center items-center flex-col gap-2 pt-4">
      <div className="flex justify-center items-center">
        <img
          src="/graphics/hnefyagp.png"
          alt="nothing on the menu"
          className="h-44 object-cover rounded-2xl"
        />
      </div>
      <span className="text-neutral-400 text-sm">Nothing on the menu</span>
    </div>
  )
}
