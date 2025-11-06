import { useState } from "react";
import { useLocation } from "wouter";

import {
  SelectOptions,
  FilterFormButtons,
  SelectOptionsCategory,
} from "../../components/Filter";
import { prop } from "../../lib/record-helpers";
import {
  useThemes,
  usePaymentOptions,
  useAmenities,
  useTowns,
  useCities,
  useCategories,
} from "../../stores/data";
import { useFilters, toString } from "../../hooks/filters-search";
import { PAYMENT_OPTIONS, AMENITIES, CATEGORIES } from "../../config/icons";
import { PageTitle } from "../../components/PageTitle";

export function Filters() {
  const [_, setLocation] = useLocation();
  const [filters, setFilters] = useFilters();
  const [cities, setCities] = useState(filters.cities);
  const [themes, setThemes] = useState(filters.themes);
  const [towns, setTowns] = useState(filters.towns);
  const [amenities, setAmenities] = useState(filters.amenities);
  const [paymentOptions, setPaymentOptions] = useState(filters.paymentOptions);
  const [categories, setCategories] = useState(filters.categories);
  const [subcategories, setSubcategories] = useState(filters.subcategories);

  const allCategoriesWithSubcategories = useCategories();
  const selectedCategoriesWithSubcategories = Object.entries(
    allCategoriesWithSubcategories,
  ).filter(([name]) => categories.includes(name));

  setFilters({
    cities,
    towns,
    themes,
    categories,
    amenities,
    paymentOptions,
    subcategories,
  });

  return (
    <section className="p-6">
      <PageTitle title="filters" />

      <div className="flex flex-col gap-10">
        <SelectOptionsCategory
          icons={CATEGORIES}
          options={Object.keys(allCategoriesWithSubcategories)}
          selected={categories}
          setSelected={setCategories}
          title="categories"
        />

        {selectedCategoriesWithSubcategories.length !== 0 && (
          <div className="bg-blue-50 p-4 rounded-xl flex flex-col gap-4">
            {selectedCategoriesWithSubcategories.map(([c, sc]) => {
              return (
                <SelectOptions
                  key={`${c}:${sc}`}
                  title={c}
                  selected={subcategories.map((_) => _.split(":")[1])}
                  options={sc}
                  setSelected={(selected) =>
                    setSubcategories(selected.map((s) => `${c}:${s}`))
                  }
                />
              );
            })}
          </div>
        )}

        <SelectOptions
          title="tags"
          selected={themes}
          options={useThemes().map(prop("name"))}
          setSelected={setThemes}
        />

        <SelectOptions
          title="payment opitons"
          selected={paymentOptions}
          options={usePaymentOptions()}
          setSelected={setPaymentOptions}
          icons={PAYMENT_OPTIONS}
        />

        <SelectOptions
          title="amenities"
          selected={amenities}
          options={useAmenities()}
          setSelected={setAmenities}
          icons={AMENITIES}
        />

        <SelectOptions
          title="towns"
          selected={towns}
          options={useTowns()}
          setSelected={setTowns}
        />

        <SelectOptions
          title="cities"
          selected={cities}
          options={useCities()}
          setSelected={setCities}
        />
      </div>

      <FilterFormButtons
        handleClickReset={() => {
          setTowns([]);
          setThemes([]);
          setAmenities([]);
          setCategories([]);
          setSubcategories([]);
          setPaymentOptions([]);
        }}
        handleClickApply={() => {
          setLocation(`/search?${toString(filters)}`);
        }}
      />
    </section>
  );
}
