import { Fragment, useState } from "react";
import { useLocation } from "wouter";

import { prop } from "../../lib/record-helpers";
import { group } from "../../lib/array-helpers";

import {
  useThemes,
  useCategories,
  useBusinesses,
  useTowns,
} from "../../stores/data";
import { useFiltersExplore } from "../../hooks/filters-explore";

import { ChooseLocation } from "../../components/ChooseLocation";
import { NavigationCategory } from "../../components/NavigationCategory";
import {
  NavigationPageDiscover,
  NavigationPageDiscoverUser,
} from "../../components/NavigationPage";
import { BasePage } from "../../components/BasePage";
import { BaseHero } from "../../components/BaseHero";

import { CATEGORIES as ICON_CATEGORIES } from "../../config/icons";
import { THEME_ORDER, CATEGORY_ORDER } from "../../config/ordering";

import {
  BusinessCardSlider,
  BusinessCardSliderItem,
} from "../../components/businessCard/BusinessCardCollection";
import { BusinessCard } from "../../components/businessCard/BusinessCard";
import { SliderSection } from "../../components/SliderSection";
import { BusinessCardUser } from "../../components/businessCard/BusinessCardUser";
import { Authenticated, Unauthenticated } from "../../components/Auth";
import {
  HandHeart as IconHandHeart,
  LucideIcon,
  NotebookPen as IconNotebookPen,
  MapPinned as IconMapPinned,
  Binoculars as IconBinoculars,
} from "lucide-react";

export function Explore() {
  const towns = useTowns();
  const businesses = useBusinesses();
  const themes = useThemes(THEME_ORDER);
  const categories = Object.keys(useCategories(CATEGORY_ORDER));

  const [city] = useState("Lagos");
  const [locationDropdown, setLocationDropdown] = useState(false);

  const [_, setLocation] = useLocation();
  const [filters, setFilters, applyFilters] = useFiltersExplore();
  const [town, setTown] = useState(filters.town);
  const filtered = applyFilters(businesses, filters);

  setFilters({ town, city });

  const grouped = group(filtered, themes.map(prop("id")), (business, theme) => {
    return business.themes.map(prop("id")).includes(theme);
  });

  return (
    <BasePage>
      <BaseHero>
        {/* <div className="bg-[url(/images/club.jpg)]"></div> */}
        <div className="flex justify-between items-end">
          <span className="capitalize font-bold text-white/80">plazzaa</span>

          <ChooseLocation
            open={locationDropdown}
            handleClickOpen={() => setLocationDropdown(true)}
            handleClickClose={() => setLocationDropdown(false)}
            active={town}
            options={["All", ...towns]}
            handleSelect={(town) => {
              setTown(town);
              setLocationDropdown(false);
            }}
          />
        </div>
        <div className="h-6" />
        <section>
          <header className="text-center flex flex-col gap-2">
            <h1 className="font-bold text-2xl capitalize">find your fun</h1>
            <p className="text-sm text-white/80">
              Personalized recommendations for places
              <br />
              and experiences in Lagos
            </p>

            <p className="text-sm font-semibold capitalize ">
              tailored just for you
            </p>
          </header>
          <div className="h-4" />
          <div className="text-[0.7rem] text-center text-white/80">
            Trusted by 5000+ explorers | 200+ curated destinations
          </div>
        </section>

        <div className="h-6" />

        <div className="flex justify-center gap-2">
          <button
            onClick={() => setLocation("/search")}
            className="capitalize text-xs font-medium border border-gray-100/25 py-2 px-4 rounded-lg"
          >
            search plazzaa
          </button>
          <button
            onClick={() => setLocation("/recommendations")}
            className="capitalize text-xs font-medium border border-plazzaa-primary py-2 px-4 rounded-lg bg-plazzaa-primary"
          >
            get recommendation
          </button>
        </div>

        <div className="h-6" />

        <div className="text-xs text-white/50 capitalize flex flex-row justify-center items-center">
          {__APP_CODENAME__}/{__APP_VERSION__}
        </div>
      </BaseHero>

      <div className="h-6" />

      <NavigationCategory
        active={"All"}
        icons={ICON_CATEGORIES}
        options={["All", ...categories]}
        handleClick={(category) => {
          const params = new URLSearchParams();

          params.append("category", category);
          if (town !== "All") params.append("towns", town);
          if (city !== "All") params.append("cities", city);

          setLocation(`/search?${params}`);
        }}
      />

      {[...grouped.entries()]
        .filter(([, businesses]) => businesses.length !== 0)
        .map(([themeId, businesses], index) => {
          const theme = themes.find((theme) => theme.id === themeId);

          if (theme === undefined) {
            throw new Error("impossible");
          }

          return (
            <Fragment key={themeId}>
              <div className="h-8" />
              {index === 1 && (
                <>
                  <WhyPlazzaa />
                  <div className="h-8" />
                </>
              )}
              <SliderSection
                title={theme.name}
                handleClickSeeAll={() => {
                  const params = new URLSearchParams();

                  params.append("tag", theme.name);
                  if (town !== "All") params.append("towns", town);
                  if (city !== "All") params.append("cities", city);

                  setLocation(`/search?${params}`);
                }}
              >
                <div className="w-full overflow-x-scroll px-6 no-scrollbar">
                  <BusinessCardSlider>
                    {businesses.slice(0, 5).map((business) => {
                      return (
                        <BusinessCardSliderItem key={business.id}>
                          <Authenticated>
                            <BusinessCardUser
                              details={business}
                              handleClick={(id: string) =>
                                setLocation(`/business/${id}`)
                              }
                            />
                          </Authenticated>

                          <Unauthenticated>
                            <BusinessCard
                              details={business}
                              handleClick={(id: string) =>
                                setLocation(`/business/${id}`)
                              }
                            />
                          </Unauthenticated>
                        </BusinessCardSliderItem>
                      );
                    })}
                  </BusinessCardSlider>
                </div>
              </SliderSection>
            </Fragment>
          );
        })}

      <div className="h-8" />

      <Authenticated>
        <NavigationPageDiscoverUser />
      </Authenticated>

      <Unauthenticated>
        <NavigationPageDiscover />
      </Unauthenticated>
    </BasePage>
  );
}

function WhyPlazzaa() {
  return (
    <div className="bg-plazzaa-primary">
      <div className="p-6 flex flex-col gap-2">
        <div className="text-xl font-medium text-white capitalize">
          why plazzaa
        </div>

        <div className="text-xs text-white/75">
          Whatever you’re into, we’ll help you find the perfect spots based on
          your mood, location, and taste
        </div>
      </div>

      <div className="pl-6 pb-6 w-full overflow-x-scroll no-scrollbar">
        <div className="flex flex-row gap-4 *:flex-shrink-0">
          <WhyPlazzaaCard
            content="Tell us your vibe and get recommendations tailored to your needs"
            icon={IconHandHeart}
            title="Get personalized picks"
          />

          <WhyPlazzaaCard
            content="Find fresh places to eat chill and celebrate without the stress"
            icon={IconBinoculars}
            title="Discover new experiences"
          />

          <WhyPlazzaaCard
            content="See what's happening around you and across your city"
            icon={IconMapPinned}
            title="Stay up to date"
          />

          <WhyPlazzaaCard
            content="Browse guides, read reviews, save for later, and share with friends"
            icon={IconNotebookPen}
            title="Plan outings better"
          />

          <div className="w-4" />
        </div>
      </div>
    </div>
  );
}

function WhyPlazzaaCard({
  icon: Icon,
  title,
  content,
}: {
  icon: LucideIcon;
  title: string;
  content: string;
}) {
  return (
    <div className="rounded-2xl relative border bg-white flex flex-col w-[220px] p-4">
      <div className="flex justify-start">
        <div className="bg-plazzaa-primary aspect-square p-2 rounded-full text-white">
          <Icon className="text-white size-4" />
        </div>
      </div>

      <div className="h-8" />

      <div className="text-sm text-gray-500 font-medium">{title}</div>

      <div className="h-1" />

      <div className="text-[10px] text-gray-500">{content}</div>
    </div>
  );
}
