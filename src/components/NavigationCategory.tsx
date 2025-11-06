import { ButtonOne } from "./ButtonOne";
import { IconMap } from "../types/icons";

export function NavigationCategory({
  icons,
  active,
  options,
  handleClick,
}: {
  active: string;
  options: readonly string[];
  icons: IconMap;
  handleClick: (option: string) => void;
}) {
  return (
    <div className="flex mx-6 items-start">
      <nav className="w-full">
        <ul className="flex flex-wrap items-center justify-start gap-2">
          {options.map((option) => (
            <li key={option}>
              <ButtonOne
                icon={icons[option] ?? icons.fallback}
                text={option}
                active={active === option}
                handleClick={() => handleClick(option)}
              />
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
