import { LucideIcon } from "lucide-react";

export function ButtonTwo({
  icon,
  text,
  handleClick,
  active,
}: {
  icon: LucideIcon;
  text: string;
  active: boolean;
  handleClick: () => void;
}) {
  return (
    <button
      type="button"
      className="flex flex-col items-center gap-2 w-full"
      onClick={handleClick}
    >
      {active && <Active text={text} icon={icon} />}
      {active || <Base text={text} icon={icon} />}
    </button>
  );
}

function Base({ text, icon: Icon }: { text: string; icon: LucideIcon }) {
  return (
    <>
      <div className="text-gray-500 w-full aspect-square rounded-full border-2 border-gray-200 flex items-center justify-center">
        <Icon />
      </div>
      <div className="text-xs font-semibold capitalize text-gray-500">
        {text}
      </div>
    </>
  );
}

function Active({ text, icon: Icon }: { text: string; icon: LucideIcon }) {
  return (
    <>
      <div className="text-white bg-plazzaa-primary w-full aspect-square rounded-full border-2 border-gray-200 flex items-center justify-center">
        <Icon />
      </div>
      <div className={`text-xs font-semibold capitalize`}>{text}</div>
    </>
  );
}
