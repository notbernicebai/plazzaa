import { Redirect, Route, Router, Switch, useLocation } from "wouter";

import { useSubdomain } from "../stores/env";

import { Home } from "./pages/Home";
import { Authenticated, Unauthenticated } from "../components/Auth";
import { Business } from "./pages/Business";
import { Explore } from "./pages/Explore";
import { Feedback } from "./pages/Feedback";
import { Filters } from "./pages/Filters";
import { Login } from "./pages/Login";
import { RegisterV2 } from "./pages/RegisterV2";
import { ResetPassword } from "./pages/ResetPassword";
import { ResetToken } from "./pages/ResetToken";
import { Review } from "./pages/Review";
import { Saved } from "./pages/Saved";
import { ScreenError } from "../components/ScreenError";
import { Search } from "./pages/Search";
import { Interests } from "./pages/Interests";
import { InterestsEdit } from "./pages/InterestsEdit";
import { UserSettings } from "./pages/UserSettings";
import { Recommendations } from "./pages/recommendations";

export function AppRouter() {
  const [url] = useLocation();
  const subdomain = useSubdomain();

  return (
    <Router base={`${subdomain}`}>
      <Switch>
        <Route path="/">
          <Redirect to="/discover" replace />
        </Route>

        <Route path="/discover" component={Explore} />
        <Route path="/business/:id" component={Business} />
        <Route path="/business/feedback/:id" component={Feedback} />
        <Route path="/business/review/:id" component={Review} />

        <Route path="/search" component={Search} />
        <Route path="/search/filters" component={Filters} />

        <Route path="/recommendations" component={Recommendations} />

        <Route path="/login" component={Login} />
        <Route path="/register" component={RegisterV2} />
        <Route path="/reset-token" component={ResetToken} />
        <Route path="/reset-password" component={ResetPassword} />

        <Route path="/for-you">
          <Authenticated children={<Interests />} />
          <Unauthenticated children={<Redirect to="/login" />} />
        </Route>

        <Route path="/for-you/edit">
          <Authenticated children={<InterestsEdit />} />
          <Unauthenticated children={<Redirect to="/login" />} />
        </Route>

        <Route path="/favourites">
          <Authenticated children={<Saved />} />
          <Unauthenticated children={<Redirect to="/login" />} />
        </Route>

        <Route path="/my-plazzaa">
          <Authenticated children={<Home />} />
          <Unauthenticated children={<Redirect to="/login" />} />
        </Route>

        <Route path="/settings">
          <Authenticated children={<UserSettings />} />
          <Unauthenticated children={<Redirect to="/login" />} />
        </Route>

        <Route>
          <ScreenError text={`404 page not found: ${url}`} />
        </Route>
      </Switch>
    </Router>
  );
}
