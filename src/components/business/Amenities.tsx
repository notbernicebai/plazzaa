import { IconGridSection } from "./IconGrid";
import { IconMap } from "../../types/icons";

export function Amenities({
  amenities,
  icons,
}: {
  amenities: readonly string[];
  icons: IconMap;
}) {
  return (
    <IconGridSection icons={icons} items={amenities} title={"amenities"} />
  );
}
