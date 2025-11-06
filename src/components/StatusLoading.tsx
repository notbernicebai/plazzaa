import { LoaderCircle } from "lucide-react";

export function StatusLoading({ text }: { text?: string }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-2">
      <LoaderCircle className="size-16 text-plazzaa-primary animate-spin" />
      {text && (
        <p className="text-sm italic capitalize font-medium text-gray-500">
          {text}
        </p>
      )}
    </div>
  );
}
