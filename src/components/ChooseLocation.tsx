import { ChevronDown, X } from "lucide-react";
import { useEffect, useRef } from "react";

export type UserLocation = Readonly<Record<"city" | "town", string>>;

export function ChooseLocation({
  open,
  active,
  options,
  handleSelect,
  handleClickOpen,
  handleClickClose,
}: {
  open: boolean;
  active: string;
  options: readonly string[];
  handleClickOpen: () => void;
  handleClickClose: () => void;
  handleSelect: (option: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const root = document.getElementById("root");
    if (root === null) return;

    function handler(event: PointerEvent) {
      if (ref.current === null) return;
      const target = event.target as Element;
      const clickedOutsideDropdown = !ref.current.contains(target);
      if (clickedOutsideDropdown) handleClickClose();
    }

    root.addEventListener("click", handler);
    return () => root.removeEventListener("click", handler);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <section className="flex justify-end items-center">
        {open ? (
          <DropDownButtonClose text={active} handleClick={handleClickClose} />
        ) : (
          <DropDownButtonOpen text={active} handleClick={handleClickOpen} />
        )}
      </section>

      {open && (
        <DropDown
          selected={active}
          options={options}
          handleClick={handleSelect}
        />
      )}
    </div>
  );
}

function DropDownButtonOpen({
  text,
  handleClick,
}: {
  text: string;
  handleClick: () => void;
}) {
  return (
    <DropDownButton text={text} handleClick={handleClick}>
      <ChevronDown className="size-4 fill-plazzaa-primary stroke-white" />
    </DropDownButton>
  );
}

function DropDownButtonClose({
  text,
  handleClick,
}: {
  text: string;
  handleClick: () => void;
}) {
  return (
    <DropDownButton text={text} handleClick={handleClick}>
      <X className="size-4 fill-plazzaa-primary stroke-red-600" />
    </DropDownButton>
  );
}

function DropDownButton({
  text,
  children,
  handleClick,
}: {
  children: React.ReactNode;
  text: string;
  handleClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex items-center gap-1"
    >
      <span className="text-white text-xs font-semibold  capitalize leading-none">
        {text}, Lagos
      </span>

      {children}
    </button>
  );
}

function DropDown({
  selected,
  options,
  handleClick,
}: {
  handleClick: (selected: string) => void;
  options: readonly string[];
  selected: string;
}) {
  return (
    <ul className="absolute top-full mt-2 right-0 bg-white shadow-sm rounded-md border border-plazzaa-primary min-w-full min-h-full z-50 p-2 flex flex-col gap-1 h-80 overflow-y-scroll">
      {options.map((option) => {
        return (
          <li key={option}>
            <div
              onMouseDown={() => {
                handleClick(option);
              }}
              className={`
              p-2 
              text-sm
              rounded-md
              cursor-pointer
              whitespace-nowrap
              text-gray-600
              hover:text-white
              hover:bg-plazzaa-primary/50
              ${selected === option ? "bg-plazzaa-primary text-white" : ""}
            `}
            >
              {option}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
