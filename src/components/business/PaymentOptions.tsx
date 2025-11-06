import { IconGridSection } from "./IconGrid";
import { IconMap } from "../../types/icons";

export function PaymentOptions({
  paymentOptions,
  icons,
}: {
  paymentOptions: readonly string[];
  icons: IconMap;
}) {
  return (
    <IconGridSection
      icons={icons}
      items={paymentOptions}
      title={"payment options"}
    />
  );
}
