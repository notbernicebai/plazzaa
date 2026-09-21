export function Pagination({ page, total }: { page: number; total: number }) {
  return (
    <div className="gap-1 flex flex-row justify-center items-center">
      {Array(total)
        .fill(0)
        .map((_, i) => {
          return (
            <div
              key={i}
              className={`rounded-full size-3 border ${i < page ? "border-neutral-600 bg-secondary" : "border-neutral-400 bg-white"}`}
            ></div>
          )
        })}
    </div>
  )
}
