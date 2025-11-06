import { createContext, useContext, useEffect, useState } from "react";
import { UserProfile } from "../types";
import { useBaseUrl } from "./env";
import { useAccessToken, useContextAuth, useLoginStatus } from "./auth";
import {
  addUserPreference,
  fetchUserPreferences,
  fetchUserProfile,
  removeUserPreference,
  updateUserProfile,
} from "../api";
import {
  failure,
  pending,
  success,
  type PendingResult,
} from "../lib/awaited-result";
import { ScreenError } from "../components/ScreenError";
import { prop } from "../lib/record-helpers";
import { useBusinesses } from "./data";
import { useLocation } from "wouter";
import { StatusLoading } from "../components/StatusLoading";
import { NavigationPageHome } from "../components/NavigationPage";

type Saved = Readonly<{
  status: "saved";
  id: string;
  resourceId: string;
}>;

type NotSaved = Readonly<{
  status: "not-saved";
  resourceId: string;
}>;

type PendingSave = Readonly<{
  status: "pending";
  resourceId: string;
}>;

type SavedDetails = Saved | NotSaved | PendingSave;

type Message =
  | { type: "save"; resourceId: string }
  | { type: "unsave"; resourceId: string }
  | { type: "save-interests"; interests: readonly string[] }
  | { type: "update-profile"; profile: Partial<UserProfile> };

type Model = {
  profile: PendingResult<UserProfile, unknown> | { status: "initial" };
  saved: readonly SavedDetails[];
};

type Store = Readonly<{
  model: Model;
  dispatch: (message: Message) => void;
}>;

const ContextUser = createContext<Store | null>(null);

export function useContextUser() {
  const context = useContext(ContextUser);

  if (context === null) {
    const errorMessage = "[NULL CONTEXT]: missing User provider";
    throw new Error(errorMessage);
  }

  return context;
}

export function ProviderUser({ children }: { children: React.ReactNode }) {
  const authenticated = useLoginStatus() === "success";

  if (authenticated) {
    return <ProviderUserAuthenticated children={children} />;
  }

  return <ProviderUserUnauthenticated children={children} />;
}

function ProviderUserUnauthenticated({
  children,
}: { children: React.ReactNode }) {
  return <>{children}</>;
}

function ProviderUserAuthenticated({
  children,
}: { children: React.ReactNode }) {
  const baseUrl = useBaseUrl();
  const [, setLocation] = useLocation();
  const accessToken = useAccessToken();
  const businesses = useBusinesses();
  const businessIds = businesses.map(prop("id"));
  const { dispatch: dispatchAuth } = useContextAuth();

  const [result, setResult] = useState<PendingResult<Model, unknown>>(
    pending(),
  );

  if (result.status === "failure") {
    console.error(result.error);
  }

  useEffect(() => {
    const promisedProfile = fetchUserProfile(baseUrl, accessToken);
    const promisedSaved = fetchUserPreferences(baseUrl, accessToken);

    const promised = Promise.all([promisedProfile, promisedSaved]);

    promised
      .then(([profile, preferences]) => {
        const saved: SavedDetails[] = businessIds.map((id) => {
          const p = preferences.find((p) => p.resourceId === id);

          if (p === undefined) {
            return {
              status: "not-saved",
              resourceId: id,
            };
          }

          return {
            status: "saved",
            resourceId: id,
            id: p.id,
          };
        });

        setResult(success({ profile: success(profile), saved }));
      })
      .catch((error) => setResult(failure(error)));
  }, [baseUrl, accessToken]);

  if (result.status === "pending") {
    return (
      <div className="h-svh w-screen flex items-center justify-center p-6">
        <StatusLoading text="loading..." />
        <NavigationPageHome />
      </div>
    );
  }

  if (result.status === "failure") {
    // todo: this some how breaks the rules of react and causes an error
    // fix later
    dispatchAuth({ type: "logout" });
    return <ScreenError text={"could not fetch user"} />;
  }

  function dispatch(message: Message) {
    if (result.status !== "success") {
      return;
    }
    const model = result.value;

    switch (message.type) {
      case "save":
        const preference = {
          resourceId: message.resourceId,
          resourceName: message.resourceId,
        };
        const business = businesses.find(
          ({ id }) => id === preference.resourceId,
        );

        console.log(
          "saving",
          business!.name,
          model.saved.find((s) => s.resourceId === preference.resourceId),
        );

        setResult((result) => {
          if (result.status !== "success") {
            throw "impossible";
          }

          return success(
            updateStatus(result.value, message.resourceId, {
              status: "pending",
              resourceId: message.resourceId,
            }),
          );
        });

        console.log(accessToken);
        addUserPreference(baseUrl, accessToken, preference)
          .then((data) => {
            setResult((result) => {
              if (result.status !== "success") {
                throw "impossible";
              }

              const updated = updateStatus(result.value, message.resourceId, {
                status: "saved",
                resourceId: message.resourceId,
                id: data.id,
              });

              return success(updated);
            });
          })
          .catch((error) => {
            setResult(
              success(
                updateStatus(model, message.resourceId, {
                  status: "not-saved",
                  resourceId: message.resourceId,
                }),
              ),
            );
            console.error(error);
          });
        return;
      case "unsave":
        setResult((result) => {
          if (result.status !== "success") {
            throw "impossible";
          }

          return success(
            updateStatus(result.value, message.resourceId, {
              status: "pending",
              resourceId: message.resourceId,
            }),
          );
        });
        const found = model.saved.find(
          (x) => x.resourceId === message.resourceId,
        );
        if (found === undefined) {
          throw "impossible";
        }
        if (found.status !== "saved") {
          throw "impossicant";
        }

        removeUserPreference(baseUrl, accessToken, found.id)
          .then(() => {
            setResult((result) => {
              if (result.status !== "success") {
                throw "impossible";
              }

              const updated = updateStatus(result.value, message.resourceId, {
                status: "not-saved",
                resourceId: message.resourceId,
              });

              return success(updated);
            });
          })
          .catch((error) => {
            setResult(
              success(
                updateStatus(model, message.resourceId, {
                  id: found.id,
                  status: "saved",
                  resourceId: message.resourceId,
                }),
              ),
            );
            console.error(error);
          });
        return;
      case "save-interests":
        if (
          result.status !== "success" ||
          result.value.profile.status !== "success"
        ) {
          console.error("can not add interests");
          return;
        }

        {
          const profile = result.value.profile.value;

          setResult(success({ ...result.value, profile: pending() }));

          const updated: UserProfile = {
            ...profile,
            locationsOfInterests: message.interests.map((name) => ({ name })),
          };

          updateUserProfile(baseUrl, accessToken, updated)
            .then(() => {
              setResult(
                success({ ...result.value, profile: success(updated) }),
              );
              setLocation("/my-plazzaa");
            })
            .catch((error) =>
              setResult(success({ ...result.value, profile: failure(error) })),
            );
        }

        return;
      case "update-profile":
        if (
          result.status !== "success" ||
          result.value.profile.status !== "success"
        ) {
          console.error("can not update profile");
          return;
        }

        const profile = result.value.profile.value;

        setResult(success({ ...result.value, profile: pending() }));

        const updated: UserProfile = {
          ...profile,
          ...message.profile,
        };

        updateUserProfile(baseUrl, accessToken, updated)
          .then(() => {
            setResult(success({ ...result.value, profile: success(updated) }));
          })
          .catch((error) =>
            setResult(success({ ...result.value, profile: failure(error) })),
          );
        return;
    }
  }

  return (
    <ContextUser.Provider value={{ model: result.value, dispatch }}>
      {children}
    </ContextUser.Provider>
  );
}

function useSelector<Selected>(selector: (model: Model) => Selected) {
  const { model } = useContextUser();
  return selector(model);
}

export function useProfile() {
  return useSelector(prop("profile"));
}

export function useInterests(): readonly string[] {
  const context = useContext(ContextUser);

  if (context === null) return [];

  const profile = useSelector(prop("profile"));
  if (profile.status !== "success") return [];

  return profile.value.locationsOfInterests.map(prop("name"));
}

export function useSaved() {
  return useSelector(prop("saved"));
}

export function useSaveStatus(id: string) {
  return useSelector(({ saved }) => {
    const item = saved.find((item) => item.resourceId === id);
    if (item === undefined) {
      throw new Error(`[SAVE ERROR]: id not found`);
    }

    return item.status;
  });
}

function updateStatus(
  model: Model,
  resourceId: string,
  status: SavedDetails,
): Model {
  return {
    ...model,
    saved: model.saved.map((item): SavedDetails => {
      if (item.resourceId !== resourceId) {
        return item;
      }

      return status;
    }),
  };
}
