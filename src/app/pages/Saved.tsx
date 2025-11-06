import { useLocation } from "wouter";

import { BasePage } from "../../components/BasePage";
import { NavigationPageFavourites } from "../../components/NavigationPage";
import { PageTitle } from "../../components/PageTitle";
import { useBusinesses } from "../../stores/data";
import { useSaved } from "../../stores/user";
import {
  BusinessCardGrid,
  BusinessCardGridItem,
} from "../../components/businessCard/BusinessCardCollection";
import { BusinessCardUser } from "../../components/businessCard/BusinessCardUser";
import { Compass } from "lucide-react";

export function Saved() {
  const savedStatus = useSaved();
  const businesses = useBusinesses();

  const [, setLocation] = useLocation();

  const saved = savedStatus.filter((s) => s.status !== "not-saved");

  const temp = saved.map((s) => {
    const found = businesses.find((b) => s.resourceId === b.id);
    if (found === undefined)
      throw new Error("item in saved array not in business array");
    return found;
  });

  return (
    <BasePage>
      <PageTitle title="favourites" />
      {temp.length === 0 ? (
        <section className="flex-1 flex flex-col items-center justify-center">
          <button
            className="flex flex-col justify-center items-center gap-2"
            onClick={() => setLocation("/discover")}
          >
            <Compass className="text-plazzaa-primary size-10" />
            <span className="text-sm font-medium text-gray-500">
              Discover businesses
            </span>
          </button>
        </section>
      ) : (
        <section className="p-6 flex flex-col gap-6">
          <BusinessCardGrid>
            {temp.map((business) => {
              return (
                <BusinessCardGridItem key={business.id}>
                  <BusinessCardUser
                    details={business}
                    handleClick={(id: string) => setLocation(`/business/${id}`)}
                  />
                </BusinessCardGridItem>
              );
            })}
          </BusinessCardGrid>
        </section>
      )}
      <NavigationPageFavourites />
    </BasePage>
  );
}
