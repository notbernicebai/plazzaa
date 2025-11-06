import { AppRouter } from "./AppRouter";
import { ProviderEnvironmentVariables } from "../stores/env";
import { ProviderData } from "../stores/data";
import { ProviderUser } from "../stores/user";
import { ProviderAuth } from "../stores/auth";

export function App() {
  return (
    <ProviderEnvironmentVariables>
      <ProviderData>
        <ProviderAuth>
          <ProviderUser>
            <AppRouter />
          </ProviderUser>
        </ProviderAuth>
      </ProviderData>
    </ProviderEnvironmentVariables>
  );
}
