import { X } from "lucide-react";
import { ButtonOne } from "./ButtonOne";
import { ButtonTwo } from "./ButtonTwo";
import { IconMap } from "../types/icons";

import * as array from "fp-ts/ReadonlyArray";

export function FilterFormHeader({ handleClick }: { handleClick: () => void }) {
  return (
    <header className="flex items-center fixed left-0 top-0 w-full px-6 h-20 bg-white z-50">
      <div className="capitalize text-3xl flex-1 font-semibold">filter</div>

      <button type="button" onClick={handleClick}>
        <X className="size-6" />
      </button>
    </header>
  );
}

export function FilterFormButtons({
  handleClickReset,
  handleClickApply,
}: {
  handleClickReset: () => void;
  handleClickApply: () => void;
}) {
  return (
    <>
      <div className="h-28" />

      <div className="fixed bottom-0 left-0 w-full bg-white z-50 flex justify-end gap-2 px-6 py-4 border-t border-t-gray-200">
        <button
          type="button"
          className="uppercase font-semibold border-2 border-red-600 bg-red-600 rounded-md text-xs py-2 px-2   text-white"
          onClick={handleClickReset}
        >
          reset
        </button>
        <button
          type="button"
          className="uppercase font-semibold border-2 border-plazzaa-primary rounded-md text-xs py-2 px-2 bg-plazzaa-primary  text-white"
          onClick={handleClickApply}
        >
          apply
        </button>
      </div>
    </>
  );
}

export function FilterChips({
  filters,
}: {
  filters: [string, readonly string[]][];
}) {
  const length = filters.flatMap(([_, items]) => items).length;
  if (length === 0) return;

  const sorted = filters.toSorted(([, a], [, b]) => a.length - b.length);
  const split = array.partitionWithIndex((index) => index % 2 === 0);
  const partitioned = split(sorted);

  return (
    <section>
      <ul className="grid grid-cols-2 gap-2">
        <div className="flex flex-col gap-2">
          {partitioned.left.map(([name, values]) => {
            if (values.length === 0) return;
            return (
              <div key={name} className="flex flex-col gap-4">
                <li>
                  <span className="text-xs font-medium text-gray-400 capitalize">
                    {name}
                  </span>
                  <div className="h-1" />
                  <ul className="flex flex-wrap gap-2">
                    {values.map((v) => {
                      return (
                        <li
                          key={v}
                          className="flex gap-1 capitalize items-center text-[10px] font-semibold text-plazzaa-primary border border-plazzaa-primary px-1  rounded-md whitespace-nowrap"
                        >
                          <span>{v.toLowerCase()}</span>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-4">
          {partitioned.right.map(([name, values]) => {
            if (values.length === 0) return;
            return (
              <div key={name} className="flex flex-col gap-4">
                <li>
                  <span className="text-xs font-medium text-gray-400 capitalize">
                    {name}
                  </span>
                  <div className="h-1" />
                  <ul className="flex flex-wrap gap-2">
                    {values.map((v) => {
                      return (
                        <li
                          key={v}
                          className="flex gap-1 capitalize items-center text-[10px] font-semibold text-plazzaa-primary border border-plazzaa-primary px-1  rounded-md whitespace-nowrap"
                        >
                          <span>{v.toLowerCase()}</span>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              </div>
            );
          })}
        </div>
      </ul>
    </section>
  );
}

export function SelectOptions({
  title,
  options,
  icons,
  selected,
  setSelected,
}: {
  title: string;
  options: readonly string[];
  selected: readonly string[];
  setSelected: (options: readonly string[]) => void;
  icons?: IconMap;
}) {
  return (
    <section>
      <SelectOptionsHeader title={title} handleClear={() => setSelected([])} />

      <div className="h-4" />

      <ul className="flex flex-wrap gap-3 justify-start">
        {options.toSorted().map((option) => {
          return (
            <li key={option}>
              <ButtonOne
                icon={icons?.[option]}
                text={option}
                active={selected.includes(option)}
                handleClick={() => {
                  if (selected.includes(option)) {
                    setSelected(selected.filter((_) => _ !== option));
                  } else {
                    setSelected([...selected, option]);
                  }
                }}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function SelectOptionsHeader({
  title,
  handleClear,
}: {
  title: string;
  handleClear: () => void;
}) {
  return (
    <header className="flex justify-between border-b border-gray-200 pb-3">
      <h1 className="text-sm font-semibold text-gray-500 capitalize">
        {title}
      </h1>

      <div>
        <button
          type="button"
          className="text-xs text-plazzaa-primary font-semibold uppercase"
          onClick={handleClear}
        >
          clear
        </button>
      </div>
    </header>
  );
}

export function SelectOptionsCategory({
  title,
  options,
  icons,
  selected,
  setSelected,
}: {
  title: string;
  options: readonly string[];
  selected: readonly string[];
  setSelected: (options: readonly string[]) => void;
  icons: IconMap;
}) {
  return (
    <section>
      <SelectOptionsHeader title={title} handleClear={() => setSelected([])} />

      <div className="h-4" />

      <ul className="grid grid-cols-4 gap-y-4 gap-x-2">
        {options.map((option) => {
          return (
            <li key={option}>
              <ButtonTwo
                icon={icons[option] ?? icons.fallback}
                text={option}
                active={selected.includes(option)}
                handleClick={() => {
                  if (selected.includes(option)) {
                    setSelected(selected.filter((_) => _ !== option));
                  } else {
                    setSelected([...selected, option]);
                  }
                }}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
