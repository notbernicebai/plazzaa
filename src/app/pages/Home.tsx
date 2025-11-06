import { useProfile, useSaved } from "../../stores/user";
import { useContextAuth } from "../../stores/auth";
import { BasePage } from "../../components/BasePage";
import { NavigationPageHome } from "../../components/NavigationPage";
import { PageTitle } from "../../components/PageTitle";
import { CirclePlus, LogOut, Settings, UserRound } from "lucide-react";
import { useBusinesses, useThemes } from "../../stores/data";
import { useLocation } from "wouter";
import { SliderSection } from "../../components/SliderSection";
import { BusinessCardUser } from "../../components/businessCard/BusinessCardUser";
import {
  BusinessCardSlider,
  BusinessCardSliderItem,
} from "../../components/businessCard/BusinessCardCollection";
import { prop } from "../../lib/record-helpers";
import { UserProfile } from "../../types";
import { StatusLoading } from "../../components/StatusLoading";
import { StatusError } from "../../components/StatusError";
import { useEffect, useState } from "react";

export function Home() {
  return (
    <BasePage>
      <PageTitle title="home">
        <UserDropdownButton />
      </PageTitle>
      <FetchUser />
      <NavigationPageHome />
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
  const savedStatus = useSaved();

  const businesses = useBusinesses();
  const themes = useThemes().map(prop("name"));
  const interests = profile.locationsOfInterests
    .map(prop("name"))
    .filter((interest) => themes.includes(interest));

  const saved = savedStatus.filter((s) => s.status !== "not-saved");

  const businessesSaved = saved.map((s) => {
    const found = businesses.find((b) => s.resourceId === b.id);
    if (found === undefined)
      throw new Error("item in saved array not in business array");
    return found;
  });

  const businessesInterested = businesses
    .filter((business) => {
      return business.themes
        .map(prop("name"))
        .some((theme) => interests.includes(theme));
    })
    .slice(0, 3);

  useEffect(() => {
    if (interests.length === 0) {
      setLocation("/for-you/edit");
    }
  }, []);

  if (interests.length === 0) {
    return undefined;
  }

  return (
    <section>
      <div className="h-4" />

      <SliderSection
        title="for you"
        handleClickSeeAll={() => setLocation("/for-you")}
      >
        <div className="w-full overflow-x-scroll px-6 no-scrollbar">
          <BusinessCardSlider>
            {businessesInterested.map((business) => {
              return (
                <BusinessCardSliderItem key={business.id}>
                  <BusinessCardUser details={business} handleClick={() => {}} />
                </BusinessCardSliderItem>
              );
            })}
            <BusinessCardSliderItem>
              <div
                onClick={() => setLocation("/for-you/edit")}
                className="flex justify-center items-center gap-2 w-full h-full min-h-60 rounded-2xl relative border border-gray-100 flex-col cursor-pointer"
              >
                <button>
                  <CirclePlus className="text-plazzaa-primary size-10" />
                </button>
                <span className="text-xs font-medium text-gray-500">
                  Add interests
                </span>
              </div>
            </BusinessCardSliderItem>
          </BusinessCardSlider>
        </div>
      </SliderSection>

      <div className="h-4" />

      {businessesSaved.length !== 0 && (
        <SliderSection
          title="favourites"
          handleClickSeeAll={() => setLocation("/favourites")}
        >
          <div className="w-full overflow-x-scroll px-6 no-scrollbar">
            <BusinessCardSlider>
              {businessesSaved.map((business) => {
                return (
                  <BusinessCardSliderItem key={business.id}>
                    <BusinessCardUser
                      details={business}
                      handleClick={() => {}}
                    />
                  </BusinessCardSliderItem>
                );
              })}
              <BusinessCardSliderItem>
                <div
                  onClick={() => setLocation("/discover")}
                  className="flex flex-col justify-center items-center gap-2 w-full h-full min-h-60 rounded-2xl relative border border-gray-100 cursor-pointer"
                >
                  <button>
                    <CirclePlus className="text-plazzaa-primary size-10" />
                  </button>
                  <span className="text-xs font-medium text-gray-500">
                    Add businesses
                  </span>
                </div>
              </BusinessCardSliderItem>
            </BusinessCardSlider>
          </div>
        </SliderSection>
      )}
    </section>
  );
}

function UserDropdownButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="border border-gray-600 rounded-full p-1"
      >
        <UserRound className="text-gray-600 size-4" />
      </button>

      {open && <UserDropdownContent />}
    </div>
  );
}

function UserDropdownContent() {
  const [, setLocation] = useLocation();
  const { dispatch } = useContextAuth();
  return (
    <ul className="absolute top-100 mt-2 right-0 bg-white shadow-sm rounded-md border border-gray-600 min-w-full min-h-full z-50 p-4 flex flex-col gap-4">
      <li className="">
        <button
          className="w-full flex justify-between items-center gap-4 text-gray-600"
          onClick={() => {
            dispatch({ type: "logout" });
          }}
        >
          <span className="text-sm font-medium  capitalize text-left">
            logout
          </span>
          <LogOut className="size-4" />
        </button>
      </li>
      <li className="">
        <button
          onClick={() => setLocation("/settings")}
          className="w-full flex justify-between items-center gap-4 text-gray-600"
        >
          <span className="text-sm font-medium capitalize text-left">
            settings
          </span>
          <Settings className="size-4" />
        </button>
      </li>
    </ul>
  );
}
