import {
  AddedPlaces,
  City,
  Compare,
  Env,
  Recommendations,
  Reviews,
  SpecialOffers,
  Token,
  User,
} from "@/stores"
import * as Business from "@/features/business/stores"
import * as Menu from "@/stores/menu"
import "@/api/analytics"

import { Router } from "./router"
import { ErrorBoundary } from "./error"
import { PlannerContext } from "@/stores/planner"

export function App() {
  return (
    <ErrorBoundary>
      <Env.Provider>
        <AddedPlaces.Provider>
          <Reviews.Provider>
            <City.Provider>
              <Recommendations.Criteria.Provider>
                <PlannerContext>
                  <Token.Provider>
                    <Business.Provider>
                      <Compare.Provider>
                        <SpecialOffers.Provider>
                          <Menu.Provider>
                            <User.Store.Provider>
                              <User.Profile.Provider>
                                <User.Saved.Business.Provider>
                                  <Router />
                                </User.Saved.Business.Provider>
                              </User.Profile.Provider>
                            </User.Store.Provider>
                          </Menu.Provider>
                        </SpecialOffers.Provider>
                      </Compare.Provider>
                    </Business.Provider>
                  </Token.Provider>
                </PlannerContext>
              </Recommendations.Criteria.Provider>
            </City.Provider>
          </Reviews.Provider>
        </AddedPlaces.Provider>
      </Env.Provider>
    </ErrorBoundary>
  )
}
