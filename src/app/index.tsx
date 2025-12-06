import { Env, Promotions, Token, User } from "@/stores"
import * as Business from "@/features/business/stores"
import * as Menu from "@/features/menu/stores"
import "@/api/analytics"

import { Router } from "./router"
import { ErrorBoundary } from "./error"

export function App() {
  return (
    <ErrorBoundary>
      <Env.Provider>
        <Token.Provider>
          <Business.Provider>
            <Promotions.Provider>
              <Menu.Provider>
                <User.Store.Provider>
                  <Router />
                </User.Store.Provider>
              </Menu.Provider>
            </Promotions.Provider>
          </Business.Provider>
        </Token.Provider>
      </Env.Provider>
    </ErrorBoundary>
  )
}
