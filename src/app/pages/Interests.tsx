import { useBusinesses, useThemes } from "../../stores/data";

import { BasePage } from "../../components/BasePage";
import { NavigationPageForYou } from "../../components/NavigationPage";
import { PageTitle } from "../../components/PageTitle";
import { prop } from "../../lib/record-helpers";
import { group } from "../../lib/array-helpers";
import { Fragment } from "react/jsx-runtime";
import { SliderSection } from "../../components/SliderSection";
import {
  BusinessCardSlider,
  BusinessCardSliderItem,
} from "../../components/businessCard/BusinessCardCollection";
import { CirclePlus, Settings } from "lucide-react";
import { useLocation } from "wouter";
import { UserProfile } from "../../types";
import { StatusLoading } from "../../components/StatusLoading";
import { StatusError } from "../../components/StatusError";
import { useProfile } from "../../stores/user";
import { BusinessCardUser } from "../../components/businessCard/BusinessCardUser";

export function Interests() {
  const [, setLocation] = useLocation();

  return (
    <BasePage>
      <PageTitle title="for you">
        <button onClick={() => setLocation("/for-you/edit")}>
          <Settings className="text-gray-600 size-5" />
        </button>
      </PageTitle>
      <FetchUser />
      <div className="h-4" />
      <NavigationPageForYou />
    </BasePage>
  );
}

function FetchUser() {
  const profile = useProfile();

  if (profile.status === "pending" || profile.status === "initial") {
    return <StatusLoading />;
  }

  if (profile.status === "failure") {
    return <StatusError text="unable to fetch user" />;
  }

  return <UserFetched profile={profile.value} />;
}

function UserFetched({ profile }: { profile: UserProfile }) {
  const [, setLocation] = useLocation();
  const businesses = useBusinesses();
  const themes = useThemes().map(prop("name"));
  const interests = profile.locationsOfInterests
    .map(prop("name"))
    .filter((interest) => themes.includes(interest));

  const grouped = group(businesses, interests, (business, theme) => {
    return business.themes.map(prop("name")).includes(theme);
  });

  if (grouped.size === 0) {
    return (
      <section className="flex-1 flex flex-col items-center justify-center">
        <button
          className="flex flex-col justify-center items-center gap-2"
          onClick={() => setLocation("/for-you/edit")}
        >
          <CirclePlus className="text-plazzaa-primary size-10" />
          <span className="text-sm font-medium text-gray-500">
            Add interests
          </span>
        </button>
      </section>
    );
  }

  return (
    <section>
      {[...grouped.entries()].map(([theme, businesses]) => {
        if (businesses.length === 0) return;

        return (
          <Fragment key={theme}>
            <div className="h-4" />
            <SliderSection title={theme} handleClickSeeAll={() => {}}>
              <div className="w-full overflow-x-scroll px-6 no-scrollbar">
                <BusinessCardSlider>
                  {businesses.map((business) => {
                    return (
                      <BusinessCardSliderItem key={business.id}>
                        <BusinessCardUser
                          details={business}
                          handleClick={() =>
                            setLocation(`/business/${business.id}`)
                          }
                        />
                      </BusinessCardSliderItem>
                    );
                  })}
                </BusinessCardSlider>
              </div>
            </SliderSection>
          </Fragment>
        );
      })}
    </section>
  );
}
