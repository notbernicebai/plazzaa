import { Share2 } from "lucide-react";

export function ButtonShare({ handleClick }: { handleClick: () => void }) {
  return (
    <button type="button" onClick={handleClick}>
      <div className="bg-white/10 aspect-square rounded-full w-9 flex items-center justify-center p-2">
        <Share2 className="h-full fill-white stroke-plazzaa-primary" />
      </div>
    </button>
  );
}
