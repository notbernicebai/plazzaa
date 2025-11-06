import { createContext, useContext, useEffect, useState } from "react";

import { EnvironmentVariables } from "../types";
import { fetchEnvironmentVariables } from "../api";
import { StatusLoading } from "../components/StatusLoading";
import { StatusError } from "../components/StatusError";
import { FullPage } from "../components/FullPage";

type Model = EnvironmentVariables;
type Store = Readonly<Record<"model", Model>>;

const EnvironmentVariablesContext = createContext<Store | null>(null);

export function useContextEnvironmentVariables() {
  const context = useContext(EnvironmentVariablesContext);

  if (context === null) {
    const errorMessage = "[NULL CONTEXT]: missing EnvironmentVariablesProvider";
    throw new Error(errorMessage);
  }

  return context;
}

export function ProviderEnvironmentVariables({
  children,
}: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown | null>(null);
  const [model, setModel] = useState<EnvironmentVariables | null>(null);

  useEffect(() => {
    fetchEnvironmentVariables()
      .then(setModel)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <FullPage>
        <StatusLoading text={"loading..."} />
      </FullPage>
    );
  }

  if (error !== null || model === null) {
    return (
      <FullPage>
        <StatusError text={"could not fetch environment variables"} />
      </FullPage>
    );
  }

  return (
    <EnvironmentVariablesContext.Provider value={{ model }}>
      {children}
    </EnvironmentVariablesContext.Provider>
  );
}

export function useSubdomain() {
  const { model } = useContextEnvironmentVariables();
  return model.SUB_DOMAIN;
}

export function useBaseUrl() {
  const { model } = useContextEnvironmentVariables();
  return model.BASE_URL;
}
