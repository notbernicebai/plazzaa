import {
  CardBase,
  CardImage,
  CardDetails,
  type PropsCardDetails,
  type PropsCardImage,
} from "./CardBase";

import { ButtonPending, ButtonSaved, ButtonNotSaved } from "./CardButton";

export type PropsBusinessCard = PropsCardDetails &
  PropsCardImage & { id: string };

export function BusinessCard({
  details,
  handleClick,
}: {
  details: PropsBusinessCard;
  handleClick: (businessId: string) => void;
}) {
  return (
    <CardBase handleClick={() => handleClick(details.id)}>
      <CardImage details={details} />
      <CardDetails details={details} />
    </CardBase>
  );
}

type SavedStatus = "saved" | "not-saved" | "pending";

export function BusinessCardWithSave({
  status,
  details,
  handleClick,
  handleAction,
}: {
  details: PropsBusinessCard;
  status: "saved" | "not-saved" | "pending";
  handleClick: (businessId: string) => void;
  handleAction: (businessId: string, action: "save" | "unsave") => void;
}) {
  const action = status === "saved" ? "unsave" : "save";
  return (
    <CardBase handleClick={() => handleClick(details.id)}>
      <SaveStatusButton
        status={status}
        handleClick={() => handleAction(details.id, action)}
      />
      <CardImage details={details} />
      <CardDetails details={details} />
    </CardBase>
  );
}

function SaveStatusButton({
  status,
  handleClick,
}: { status: SavedStatus; handleClick: () => void }) {
  switch (status) {
    case "pending":
      return <ButtonPending />;
    case "saved":
      return <ButtonSaved handleClick={handleClick} />;
    case "not-saved":
      return <ButtonNotSaved handleClick={handleClick} />;
  }
}
