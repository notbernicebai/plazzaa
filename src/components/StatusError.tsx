import { TriangleAlert } from "lucide-react";

export function StatusError({ text }: { text?: string }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-2">
      <TriangleAlert className="size-16 text-red-500" />
      {text && <p className="text-center font-medium text-gray-500">{text}</p>}
    </div>
  );
}
