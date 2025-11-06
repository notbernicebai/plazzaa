import { useState } from "react";
import * as option from "fp-ts/Option";

import { ButtonOne } from "../../../components/ButtonOne";
import { FiltersSearch } from "../../../types";

type ChoiceGroupSize = "single" | "double" | "group-small" | "group-large";

function toggle(
  current: ChoiceGroupSize | null,
  next: ChoiceGroupSize,
): null | ChoiceGroupSize {
  return next === current ? null : next;
}

export function QuestionGroupSize({
  handleAnswers,
}: {
  handleFilters: (filters: FiltersSearch) => void;
  handleAnswers: (
    x: option.Option<{ question: string; answers: readonly string[] }>,
  ) => void;
}) {
  const [selected, setSelected] = useState<ChoiceGroupSize | null>(null);

  function handleClick(value: ChoiceGroupSize) {
    const next = toggle(selected, value);
    setSelected(next);

    if (next === null) {
      handleAnswers(option.none);
    } else {
      handleAnswers(
        option.some({
          question: "how many people are going",
          answers: [value],
        }),
      );
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="">How many people are going?</p>
      <ul className="flex flex-wrap gap-2 justify-start">
        <li>
          <ButtonOne
            active={selected === "single"}
            handleClick={() => handleClick("single")}
            text="just me"
          />
        </li>

        <li>
          <ButtonOne
            active={selected === "double"}
            handleClick={() => handleClick("double")}
            text="two people"
          />
        </li>

        <li>
          <ButtonOne
            active={selected === "group-small"}
            handleClick={() => handleClick("group-small")}
            text="small group (3 - 5)"
          />
        </li>

        <li>
          <ButtonOne
            active={selected === "group-large"}
            handleClick={() => handleClick("group-large")}
            text="large group (6+)"
          />
        </li>
      </ul>
    </div>
  );
}
