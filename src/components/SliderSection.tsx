import { ChevronRight } from "lucide-react";

export function SliderSection({
  title,
  children,
  handleClickSeeAll,
}: {
  title: string;
  children: React.ReactNode;
  handleClickSeeAll: () => void;
}) {
  return (
    <section>
      <header className="flex flex-row justify-between px-6">
        <h2 className="text-xl font-medium text-gray-600 capitalize">
          {title}
        </h2>
        <button
          type="button"
          onClick={handleClickSeeAll}
          className="text-gray-500 text-sm flex flex-row justify-between items-center"
        >
          See All
          <ChevronRight className="stroke-gray-500 size-5" />
        </button>
      </header>

      <div className="h-4" />

      {children}
    </section>
  );
}
