import Fuse from "fuse.js";
import { useState } from "react";
import { useLocation } from "wouter";

import { useFilters, applyFilters, toString } from "../../hooks/filters-search";

import { prop } from "../../lib/record-helpers.ts";
import { useBusinesses } from "../../stores/data";

import { BasePage } from "../../components/BasePage";
import {
  NavigationPageSearch,
  NavigationPageSearchUser,
} from "../../components/NavigationPage";
import { FilterChips } from "../../components/Filter";
import { FilterButton } from "../../components/ButtonFilter";
import { PageTitle } from "../../components/PageTitle";
import { SearchBar } from "../../components/SearchBar";
import { Authenticated, Unauthenticated } from "../../components/Auth.tsx";
import {
  BusinessCardGrid,
  BusinessCardGridItem,
} from "../../components/businessCard/BusinessCardCollection.tsx";
import { BusinessCard } from "../../components/businessCard/BusinessCard.tsx";
import { BusinessCardUser } from "../../components/businessCard/BusinessCardUser.tsx";
import { BugOff, Eye, EyeClosed } from "lucide-react";

export function Search() {
  const [, setLocation] = useLocation();
  const [filters] = useFilters();
  const [searchValue, setSearchValue] = useState("");

  const [filtersOpen, setFiltersOpen] = useState(false);

  const businesses = useBusinesses();
  const filtered = applyFilters(filters, businesses);

  const keys = ["name", "description", "businessCategory", "theme"];
  const fuse = new Fuse(filtered, { keys });
  const filteredSearch =
    searchValue === "" ? filtered : fuse.search(searchValue).map(prop("item"));

  const filterCount = Object.values(filters).reduce((p, v) => p + v.length, 0);

  return (
    <BasePage>
      <PageTitle title="search" />
      <section className="p-6 flex-1 flex flex-col gap-6">
        <div className="flex gap-2">
          <SearchBar
            bg="light"
            searchValue={searchValue}
            handleInput={setSearchValue}
            handleClick={() => {}}
          />
          <FilterButton
            handleClick={() => {
              setLocation(`/search/filters?${toString(filters)}`);
            }}
          />
        </div>

        {filterCount === 0 ? (
          <></>
        ) : (
          <div className="flex flex-col gap-2 bg-plazzaa-primary/5 rounded-md px-2 py-2">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex justify-between items-center"
            >
              <div className="text-plazzaa-primary text-xs font-semibold capitalize">
                filters
              </div>
              {filtersOpen ? (
                <div className="flex gap-2">
                  {/* <Share2 className="text-plazzaa-primary size-4" /> */}
                  {/* <Bookmark className="text-plazzaa-primary size-4" /> */}
                  <Eye className="text-plazzaa-primary size-4" />
                </div>
              ) : (
                <EyeClosed className="text-plazzaa-primary size-4" />
              )}
            </button>

            {filtersOpen ? (
              <FilterChips
                filters={[
                  ["towns", filters.towns],
                  ["tags", filters.themes],
                  ["categories", filters.categories],
                  ["amenities", filters.amenities],
                  ["payment options", filters.paymentOptions],
                  [
                    "subcategories",
                    filters.subcategories.map((_) => _.replace(":", " | ")),
                  ],
                ]}
              />
            ) : (
              <></>
            )}
          </div>
        )}

        {filteredSearch.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            <button
              className="flex flex-col justify-center items-center gap-2"
              onClick={() => setLocation("/discover")}
            >
              <BugOff className="text-plazzaa-primary size-10" />
              <span className="text-xs font-medium text-gray-500">
                No matching businesses
              </span>
            </button>
          </div>
        ) : (
          <>
            <BusinessCardGrid>
              {filteredSearch.map((business) => {
                return (
                  <BusinessCardGridItem key={business.id}>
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
                  </BusinessCardGridItem>
                );
              })}
            </BusinessCardGrid>
          </>
        )}
      </section>

      <Authenticated>
        <NavigationPageSearchUser />
      </Authenticated>

      <Unauthenticated>
        <NavigationPageSearch />
      </Unauthenticated>
    </BasePage>
  );
}
