import { useState } from "react";
import * as set from "fp-ts/Set";
import * as string from "fp-ts/string";
import * as option from "fp-ts/Option";

import { ButtonOne } from "../../../components/ButtonOne";
import { useTowns } from "../../../stores/data";
import { FiltersSearch } from "../../../types";
import { create } from "../../../hooks/filters-search";

export function QuestionTown({
  handleFilters,
  handleAnswers,
}: {
  handleFilters: (filters: FiltersSearch) => void;
  handleAnswers: (
    x: option.Option<{ question: string; answers: readonly string[] }>,
  ) => void;
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  return (
    <div className="flex flex-col gap-4">
      <p className="">Where are you headed?</p>

      <ul className="flex flex-wrap gap-2 justify-start">
        {useTowns().map((town) => {
          return (
            <li key={town}>
              <ButtonOne
                active={set.elem(string.Eq)(town)(selected)}
                handleClick={() => {
                  const next = set.toggle<string>(string.Eq)(town)(selected);
                  setSelected(next);

                  const filters = create({ towns: [...next] });
                  handleFilters(filters);

                  if (set.isEmpty(next)) handleAnswers(option.none);
                  else
                    handleAnswers(
                      option.some({
                        question: "Where are you headed",
                        answers: set.toArray(string.Ord)(next),
                      }),
                    );
                }}
                text={town}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
