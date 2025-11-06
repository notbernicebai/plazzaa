import * as option from "fp-ts/Option";

import {
  EyeClosed as IconEyeClosed,
  PersonStanding as IconPersonStanding,
  PartyPopper as IconPartyPopper,
  UsersRound as IconUsersRound,
  Laptop as IconLaptop,
  LucideIcon,
  Heart as IconHeart,
} from "lucide-react";
import { FiltersSearch } from "../../../types";
import { create, empty } from "../../../hooks/filters-search";
import { useState } from "react";

type ChoiceVibe =
  | "celebrations"
  | "family-time"
  | "group-fun"
  | "me-time"
  | "romantic"
  | "self-care"
  | "work";

const mappingVibe: Record<ChoiceVibe, FiltersSearch> = {
  romantic: create({
    themes: [
      "Date Night",
      "Scenic Views",
      "Instagram-Worthy",
      "Arts and Culture",
    ],
  }),
  celebrations: create({
    themes: [
      "Celebration",
      "Best for Groups",
      "Live Music",
      "Afrobeats",
      "Girls Night Out",
    ],
  }),
  "family-time": create({
    themes: [
      "Family Fun",
      "Outdoor Adventure",
      "Best for Groups",
      "Local Favourites",
    ],
  }),
  "group-fun": create({
    themes: [
      "Best for Groups",
      "Live Music",
      "Singles and Mingling",
      "Outdoor Adventure",
      "Celebration",
      "Afrobeats",
      "Sports and Football",
      "Girls Night Out",
    ],
  }),
  "me-time": create({
    themes: [
      "Arts and Culture",
      "Instagram-Worthy",
      "Scenic Views",
      "Boujee",
      "Local Favourites",
    ],
  }),
  "self-care": create({
    themes: ["Self-Care"],
  }),
  work: create({
    themes: ["Remote Work", "Cafe"],
  }),
};

function ButtonVibe({
  active,
  content,
  handleClick,
  icon: Icon,
  title,
}: {
  active: boolean;
  content: string;
  handleClick: () => void;
  icon: LucideIcon;
  title: string;
}) {
  return (
    <button
      onClick={handleClick}
      className={`h-full flex items-start py-2 px-4 gap-4 rounded-xl border  ${
        active
          ? "bg-plazzaa-primary border-plazzaa-primary text-white"
          : "border-gray-300"
      }`}
    >
      <div className="flex flex-col gap-1">
        <div className="flex justify-between">
          <span className="font-medium text-left text-sm capitalize">
            {title}
          </span>
          <Icon className="size-4" />
        </div>
        <div className="text-[10px] text-left">{content}</div>
      </div>
    </button>
  );
}

function toggle(
  current: ChoiceVibe | null,
  next: ChoiceVibe,
): null | ChoiceVibe {
  return next === current ? null : next;
}

export function QuestionVibe({
  handleFilters,
  handleAnswers,
}: {
  handleFilters: (filters: FiltersSearch) => void;
  handleAnswers: (
    x: option.Option<{ question: string; answers: readonly string[] }>,
  ) => void;
}) {
  const question = "what is the vibe or the occassion";
  const [selected, setSelected] = useState<ChoiceVibe | null>(null);

  return (
    <div className="flex flex-col gap-4">
      <p className="">What's the vibe or occasion?</p>

      <ul className="grid grid-cols-2 gap-2 text-gray-500">
        <li>
          <ButtonVibe
            active={selected === "romantic"}
            title="romantic"
            content="Perfect for date nights or something special"
            icon={IconHeart}
            handleClick={() => {
              const next = toggle(selected, "romantic");
              setSelected(next);

              if (next === null) {
                handleFilters(empty());
                handleAnswers(option.none);
                return;
              }

              handleAnswers(option.some({ question, answers: ["romantic"] }));
              handleFilters(create(mappingVibe["romantic"]));
            }}
          />
        </li>

        <li>
          <ButtonVibe
            active={selected === "group-fun"}
            title="group fun"
            content="Great for lively hangouts and shared experiences"
            icon={IconUsersRound}
            handleClick={() => {
              const next = toggle(selected, "group-fun");
              setSelected(toggle(selected, "group-fun"));

              if (next === null) {
                handleFilters(empty());
                handleAnswers(option.none);
                return;
              }

              handleAnswers(option.some({ question, answers: ["group-fun"] }));
              handleFilters(create(mappingVibe["group-fun"]));
            }}
          />
        </li>

        <li>
          <ButtonVibe
            active={selected === "celebrations"}
            title="celebrations"
            content="Great for birthdays, parties and special moments"
            icon={IconPartyPopper}
            handleClick={() => {
              const next = toggle(selected, "celebrations");
              setSelected(next);
              if (next === null) {
                handleFilters(empty());
                handleAnswers(option.none);
                return;
              }
              handleAnswers(
                option.some({ question, answers: ["celebrations"] }),
              );
              handleFilters(create(mappingVibe["celebrations"]));
            }}
          />
        </li>

        <li>
          <ButtonVibe
            active={selected === "self-care"}
            title="self care"
            content="Wellness, beauty and and pampering options"
            icon={IconEyeClosed}
            handleClick={() => {
              const next = toggle(selected, "self-care");
              setSelected(next);
              if (next === null) {
                handleFilters(empty());
                handleAnswers(option.none);
                return;
              }
              handleAnswers(option.some({ question, answers: ["self-care"] }));
              handleFilters(create(mappingVibe["self-care"]));
            }}
          />
        </li>

        <li>
          <ButtonVibe
            active={selected === "me-time"}
            title="me time"
            content="Peaceful spots to unwind solo"
            icon={IconPersonStanding}
            handleClick={() => {
              const next = toggle(selected, "me-time");
              setSelected(next);
              if (next === null) {
                handleFilters(empty());
                handleAnswers(option.none);
                return;
              }
              handleAnswers(option.some({ question, answers: ["me-time"] }));
              handleFilters(create(mappingVibe["me-time"]));
            }}
          />
        </li>

        <li>
          <ButtonVibe
            active={selected === "work"}
            title="work"
            content="Cool quiet spots for work, meetings, etc"
            icon={IconLaptop}
            handleClick={() => {
              const next = toggle(selected, "work");
              setSelected(next);
              if (next === null) {
                handleFilters(empty());
                handleAnswers(option.none);
                return;
              }
              handleAnswers(option.some({ question, answers: ["work"] }));
              handleFilters(create(mappingVibe["work"]));
            }}
          />
        </li>

        <li>
          <ButtonVibe
            active={selected === "family-time"}
            title="family time"
            content="Safe fun and kid-friendly picks"
            icon={IconUsersRound}
            handleClick={() => {
              const next = toggle(selected, "family-time");
              setSelected(next);
              if (next === null) {
                handleFilters(empty());
                handleAnswers(option.none);
                return;
              }

              handleAnswers(
                option.some({ question, answers: ["family-time"] }),
              );
              handleFilters(create(mappingVibe["family-time"]));
            }}
          />
        </li>
      </ul>
    </div>
  );
}
