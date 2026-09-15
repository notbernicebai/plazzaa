import { Redirect, Route, Router as WouterRouter, Switch } from "wouter"

import * as RemoteData from "@/lib/remote-data"

import { useEnv } from "@/stores/env"

import * as Auth from "@/app/pages/auth"
import { User } from "@/app/pages/user"
import * as Discover from "@/app/pages/discover"

import * as Business from "@/app/pages/business"

import { RateUs } from "@/app/pages/rate-us"
import * as Recommendations from "@/app/pages/recommendations"
import * as Planner from "@/app/pages/planner"
import * as Logo from "@/components/logo"
import { useTrackSessionDuration } from "@/utils/hooks"
import { useCity } from "@/hooks"
import { OffersMarketplace } from "@/app/pages/offers-marketplace"
import { OfferProfile } from "@/app/pages/offers-marketplace/offer/[id]"
import { OffersFilters } from "@/app/pages/offers-marketplace/search/results/filters"
import { OffersSearchResults } from "@/app/pages/offers-marketplace/search/results"
import { ViewSelected } from "@/components/compare"
import * as Compare from "../pages/compare"

import { Home } from "../pages/home"
import AddPlace from "../pages/add-place"
import * as WriteReview from "../pages/write-review"
import SidebarDialog from "@/components/sidebar"
import GlobalSearchDialog from "@/components/search"
import { SearchResults } from "../pages/search/results"
import { SearchFilters } from "../pages/search/filter"
import SearchDialog from "@/components/_pages/write-review/search-dialog"
import { SelectCityDialog } from "@/components/city"

export function Router() {
  const env = useEnv()
  const city = useCity()
  useTrackSessionDuration()

  return RemoteData.fold3Unsafe(env, {
    onNone: (): React.ReactNode => {
      return (
        <section className="h-svh bg-primary flex justify-center items-center *:animate-pulse">
          <Logo.Root>
            <Logo.Icon bg="fill-white" letter="fill-primary" size="xl" />
          </Logo.Root>
        </section>
      )
    },
    onSuccess: ({ APP_ROOT }): React.ReactNode => {
      return (
        <>
          <WouterRouter base={APP_ROOT}>
            <Switch>
              <Route path="/" component={Home} />

              <Route
                path="/discover"
                component={() => <Redirect to={`/discover/${city}`} />}
              />

              <Route path="/discover/:city" component={Discover.Discover} />

              <Route
                path="/discover/:city/special-offers"
                component={Discover.SpecialOffers}
              />

              <Route path="/discover/:city/tags" component={Discover.Tags} />
              <Route
                path="/discover/:city/tags/:name"
                component={Discover.Tag}
              />
              <Route
                path="/discover/:city/tags/:name/filters"
                component={Discover.TagFilters}
              />

              <Route
                path="/discover/:city/categories"
                component={Discover.Categories}
              />
              <Route
                path="/discover/:city/categories/:name"
                component={Discover.Category}
              />
              <Route
                path="/discover/:city/categories/:name/filters"
                component={Discover.CategoryFilters}
              />

              <Route
                path="/recommendations/questions"
                component={Recommendations.Questions}
              />

              <Route
                path="/recommendations/results"
                component={Recommendations.Results}
              />

              <Route path="/planner" component={Planner.default} />
              <Route
                path="/planner/recommendations"
                component={Planner.Recommendations}
              />

              <Route path="/business/:id" component={Business.Index} />

              <Route path="/rate-us" component={RateUs} />

              <Route path="/auth/sign-up" component={Auth.SignUp} />
              <Route path="/auth/sign-in" component={Auth.SignIn} />
              <Route path="/auth/sign-out" component={Auth.SignOut} />

              <Route
                path="/auth/password/forgot"
                component={Auth.Password.Forgot}
              />

              <Route
                path="/auth/password/reset"
                component={Auth.Password.Reset}
              />

              <Route path="/user" component={User} />
              <Route path="/user/profile" component={User.Profile} />
              <Route path="/user/profile/edit" component={User.Profile.Edit} />
              <Route
                path="/user/onboarding/step-1"
                component={User.Onboarding.Step1}
              />

              <Route
                path="/user/onboarding/step-2"
                component={User.Onboarding.Step2}
              />

              <Route path="/user/my-plazzaa" component={User.MyPlazzaa} />
              <Route
                path="/user/my-plazzaa/saved"
                component={User.MyPlazzaa.Saved}
              />

              <Route
                path="/user/my-plazzaa/recommendations"
                component={User.MyPlazzaa.Recommendations}
              />

              <Route
                path="/offers-marketplace/offer/:id"
                component={OfferProfile}
              />

              <Route path="/offers-marketplace/search/results">
                <OffersSearchResults />
              </Route>

              <Route path="/offers-marketplace/search/results/filters">
                <OffersFilters />
              </Route>

              <Route
                path="/offers-marketplace/:tab"
                component={OffersMarketplace}
              />

              <Route path="/compare">
                <Redirect to="/compare/side-by-side" />
              </Route>

              <Route path="/compare/side-by-side">
                <Compare.SideBySide />
              </Route>

              <Route path="/add-place">
                <AddPlace />
              </Route>

              <Route path="/write-review">
                <WriteReview.Index />
              </Route>

              <Route path="/write-review/edit/success">
                <WriteReview.Success />
              </Route>

              <Route path="/write-review/edit/:id">
                <WriteReview.Edit />
              </Route>

              <Route path="/search/results">
                <SearchResults />
              </Route>

              <Route path="/search/results/filters">
                <SearchFilters />
              </Route>

              <Route>page not found</Route>
            </Switch>

            <ViewSelected />
          </WouterRouter>

          <SidebarDialog />
          <GlobalSearchDialog />
          <SelectCityDialog />
          <SearchDialog />
        </>
      )
    },
  })
}
