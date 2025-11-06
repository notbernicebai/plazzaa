import { SlidersHorizontal } from "lucide-react";

export function FilterButton({ handleClick }: { handleClick: () => void }) {
  return (
    <button
      type="button"
      className="flex gap-1 items-center bg-plazzaa-primary rounded-full px-3 py-2"
      onClick={handleClick}
    >
      <SlidersHorizontal className="stroke-white size-4" />
      <div className="text-white text-xs font-semibold capitalize">filters</div>
    </button>
  );
}
