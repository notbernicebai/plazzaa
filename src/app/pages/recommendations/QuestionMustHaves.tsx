import { useState } from "react";
import * as set from "fp-ts/Set";
import * as string from "fp-ts/string";
import * as option from "fp-ts/Option";

import { concat, create, empty } from "../../../hooks/filters-search";
import { ButtonOne } from "../../../components/ButtonOne";
import { FiltersSearch } from "../../../types";

const mappings: Record<string, FiltersSearch> = {
  "food-available": create({ categories: ["Food"] }),
  "card-payments": create({ paymentOptions: ["CARD"] }),
  parking: create({ amenities: ["Parking"] }),
};

export function QuestionMustHaves({
  handleFilters,
  handleAnswers,
}: {
  handleFilters: (filters: FiltersSearch) => void;
  handleAnswers: (
    x: option.Option<{ question: string; answers: readonly string[] }>,
  ) => void;
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  function handleClick(clicked: string) {
    const toggle = set.toggle<string>(string.Eq);
    const next = toggle(clicked)(selected);
    setSelected(next);

    if (set.isEmpty(next)) {
      handleFilters(empty());
      handleAnswers(option.none);
      return;
    }
    const filters = set
      .toArray(string.Ord)(next)
      .map((key) => mappings[key])
      .reduce(concat, empty());
    handleFilters(filters);
    handleAnswers(
      option.some({
        question: "select any must haves",
        answers: set.toArray(string.Ord)(next),
      }),
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="">Select any must haves?</p>
      <ul className="flex flex-wrap gap-2 justify-start">
        <li>
          <ButtonOne
            active={set.elem(string.Eq)("food-available")(selected)}
            handleClick={() => handleClick("food-available")}
            text="food available"
          />
        </li>
        <li>
          <ButtonOne
            active={set.elem(string.Eq)("parking")(selected)}
            handleClick={() => handleClick("parking")}
            text="parking"
          />
        </li>
        <li>
          <ButtonOne
            active={set.elem(string.Eq)("card-payments")(selected)}
            handleClick={() => handleClick("card-payments")}
            text="card payments"
          />
        </li>
      </ul>
    </div>
  );
}
