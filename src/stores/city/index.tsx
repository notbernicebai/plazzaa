import React from "react";

export type City = "Lagos" | "Abuja";

type Context = {
  city: City;
  setCity: (city: City) => void;
};

const Context = React.createContext<null | Context>(null);

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const [city, setCity] = React.useState<City>("Lagos");

  return (
    <Context.Provider value={{ city, setCity }}>{children}</Context.Provider>
  );
}

export function useCity(): readonly [City, (city: City) => void] {
  const context = React.useContext(Context);

  if (context === null) {
    const message = "[city store]: provider not mounted";
    throw new Error(message);
  }

  return [context.city, context.setCity] as const;
}
