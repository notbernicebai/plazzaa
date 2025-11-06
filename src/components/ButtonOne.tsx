import { LucideIcon } from "lucide-react";

export function ButtonOne({
  text,
  icon,
  active,
  handleClick,
}: {
  text: string;
  active: boolean;
  handleClick: () => void;
  icon?: LucideIcon;
}) {
  if (active) {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="flex items-center gap-2 py-1 px-2 border rounded-md border-plazzaa-primary bg-plazzaa-primary text-white"
      >
        <ButtonContent text={text} icon={icon} />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex items-center gap-2 py-1 px-2 border rounded-md border-gray-200 text-gray-500"
    >
      <ButtonContent text={text} icon={icon} />
    </button>
  );
}

function ButtonContent({
  text,
  icon: Icon,
}: { text: string; icon?: LucideIcon }) {
  return (
    <div className="flex items-center gap-2">
      {Icon && <Icon className="size-4" />}
      <span className="text-xs font-medium capitalize">{text}</span>
    </div>
  );
}
