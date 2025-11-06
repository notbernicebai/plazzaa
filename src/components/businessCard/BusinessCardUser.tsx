import { useContextUser, useSaveStatus } from "../../stores/user";
import { BusinessCardWithSave, PropsBusinessCard } from "./BusinessCard";

export function BusinessCardUser({
  details,
  handleClick,
}: {
  details: PropsBusinessCard;
  handleClick: (businessId: string) => void;
}) {
  const action = useSaveStatus(details.id);
  const { dispatch } = useContextUser();

  return (
    <BusinessCardWithSave
      status={action}
      details={details}
      handleClick={handleClick}
      handleAction={(id, type) => dispatch({ type, resourceId: id })}
    />
  );
}
