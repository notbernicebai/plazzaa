import { LucideIcon } from "lucide-react";
import { Header } from "./Header";
import { IconMap } from "../../types/icons";

export function IconGrid({
  children,
}: { children: ReturnType<typeof IconGridItem>[] }) {
  return <ul className="grid grid-cols-2 gap-4">{children}</ul>;
}

export function IconGridItem({
  name,
  icon: Icon,
}: { name: string; icon: LucideIcon }) {
  return (
    <li className="text-plazzaa-primary flex gap-2 items-center justify-start">
      <Icon className="" />
      <span className="capitalize text-sm text-gray-500">{name}</span>
    </li>
  );
}

export function IconGridSection({
  title,
  items,
  icons,
}: {
  title: string;
  items: readonly string[];
  icons: IconMap;
}) {
  if (items.length === 0) return;

  return (
    <section>
      <Header title={title} />
      <div className="h-4" />
      <IconGrid>
        {items.map((item) => {
          return (
            <IconGridItem
              key={item}
              name={item.toLowerCase()}
              icon={icons[item] ?? icons.fallback}
            />
          );
        })}
      </IconGrid>
    </section>
  );
}
