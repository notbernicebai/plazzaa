import { Header } from "./Header";

export function Description({ description }: { description: string }) {
  return (
    <section>
      <Header title="description" />
      <div className="h-4" />
      <p className=" text-gray-600 text-sm">{description}</p>
    </section>
  );
}
