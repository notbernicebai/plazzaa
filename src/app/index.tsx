import { Env } from "@/stores"
import * as Business from "@/features/business/stores"
import * as Menu from "@/features/menu/stores"
import '@/api/analytics';

import { Router } from "./router"
import { ErrorBoundary } from "./error"


export function App() {
  return (
    <ErrorBoundary>
      <Env.Provider>
        <Business.Provider>
          <Menu.Provider>
            <Router />
          </Menu.Provider>
        </Business.Provider>
      </Env.Provider>
    </ErrorBoundary>
  )
}
