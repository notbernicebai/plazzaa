import { formatAmount } from "../../../lib/string-helpers";
import { create, empty } from "../../../hooks/filters-search";
import { FiltersSearch } from "../../../types";
import { useState } from "react";
import * as option from "fp-ts/Option";

type ChoiceBudget = "affordable" | "high-end";

function toggle(
  current: ChoiceBudget | null,
  next: ChoiceBudget,
): null | ChoiceBudget {
  return next === current ? null : next;
}

type RangeLt = { tag: "lt"; max: number };
type RangeGt = { tag: "gt"; min: number };
type RangeBt = { tag: "bt"; min: number; max: number };
type Range = RangeLt | RangeGt | RangeBt;

export function QuestionBudget({
  handleFilters,
  handleAnswers,
}: {
  handleFilters: (filters: FiltersSearch) => void;
  handleAnswers: (
    x: option.Option<{ question: string; answers: readonly string[] }>,
  ) => void;
}) {
  const [selected, setSelected] = useState<"affordable" | "high-end" | null>(
    null,
  );

  return (
    <div className="flex flex-col gap-4">
      <p className="">What is your budget?</p>

      <ul className="flex gap-2 justify-start">
        <li>
          <ButtonBudget
            active={selected === "affordable"}
            handleClick={() => {
              const next = toggle(selected, "affordable");
              setSelected(next);

              const filters =
                next === null
                  ? empty()
                  : create({ themes: ["Budget-Friendly"] });

              handleFilters(filters);

              if (next === null) {
                handleAnswers(option.none);
              } else {
                handleAnswers(
                  option.some({
                    question: "what is your budget",
                    answers: ["affordable"],
                  }),
                );
              }
            }}
            range={{ tag: "lt", max: 30000 }}
            title="Affordable"
          />
        </li>
        <li>
          <ButtonBudget
            active={selected === "high-end"}
            handleClick={() => {
              const next = toggle(selected, "high-end");
              setSelected(next);

              const filters =
                next === null ? empty() : create({ themes: ["Boujee"] });

              handleFilters(filters);

              if (next === null) {
                handleAnswers(option.none);
              } else {
                handleAnswers(
                  option.some({
                    question: "what is your budget",
                    answers: ["high-end"],
                  }),
                );
              }
            }}
            range={{ tag: "gt", min: 30000 }}
            title="High-End"
          />
        </li>
      </ul>
    </div>
  );
}

export function ButtonBudget({
  title,
  range,
  active,
  handleClick,
}: {
  title: string;
  range: Range;
  active: boolean;
  handleClick: () => void;
}) {
  if (active) {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="flex items-center gap-2 py-1 px-2 border rounded-md border-plazzaa-primary bg-plazzaa-primary text-white"
      >
        <ButtonContent title={title} range={range} />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex items-center gap-2 py-1 px-2 border rounded-md border-gray-200 text-gray-500"
    >
      <ButtonContent title={title} range={range} />
    </button>
  );
}

function ButtonContent({ title, range }: { title: string; range: Range }) {
  return (
    <div className="flex flex-col justify-center items-center gap-1">
      <span className="text-xs font-medium capitalize">{title}</span>
      <span className="text-[10px] font-medium">
        {range.tag === "bt" && (
          <>
            {formatAmount(range.min, 0)} to {formatAmount(range.max, 0)}
          </>
        )}

        {range.tag === "gt" && <>over {formatAmount(range.min, 0)}</>}
        {range.tag === "lt" && <>under {formatAmount(range.max, 0)}</>}
      </span>
    </div>
  );
}
