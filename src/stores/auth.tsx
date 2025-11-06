import { createContext, useContext, useEffect, useReducer } from "react";
import { jwtDecode } from "jwt-decode";

import { JwtData, LoginDetails, RegistrationDetails } from "../types";
import { login, register } from "../api";
import { useBaseUrl } from "./env";
import { useLocation } from "wouter";

type Initial = { status: "initial" };
type Pending = { status: "pending" };
type Failure = { status: "failure"; error: unknown };
type Success = { status: "success"; jwtData: JwtData };

type Login = Initial | Pending | Failure | Success;

type Register = Initial | Pending | Failure | { status: "success" };

type Model = {
  login: Login;
  register: Register;
};

type MessageRuntime =
  | { type: "reset" }
  | { type: "login-pending" }
  | { type: "login-failure"; error: unknown }
  | { type: "login-success"; jwtData: JwtData }
  | { type: "logout-success" }
  | { type: "registration-success" }
  | { type: "registration-failure"; error: unknown }
  | { type: "registration-pending" };

type MessageUser =
  | { type: "reset" }
  | { type: "logout" }
  | { type: "login"; details: LoginDetails }
  | { type: "login-manual"; jwtData: JwtData }
  | { type: "register"; details: RegistrationDetails };

type Store = Readonly<{
  model: Model;
  dispatch: (message: MessageUser) => void;
}>;

const AuthContext = createContext<Store | null>(null);

export function useContextAuth() {
  const context = useContext(AuthContext);

  if (context === null) {
    const errorMessage = "[NULL CONTEXT]: missing AuthProvider";
    throw new Error(errorMessage);
  }

  return context;
}

export function ProviderAuth({ children }: { children: React.ReactNode }) {
  const [, setLocation] = useLocation();
  const baseUrl = useBaseUrl();
  const [model, dispatch] = useReducer(update, {
    register: { status: "initial" },
    login: { status: "initial" },
  });

  useEffect(() => {
    const localStore = localStorage.getItem("local-store-auth");
    if (localStore === null) {
      console.log("local storage empty returning");
      return;
    }

    const jwtData: JwtData = JSON.parse(localStore);
    const decoded = jwtDecode(jwtData.accessToken);
    const exp = decoded.exp;

    if (exp === undefined) {
      throw "exp missing from stored jwt";
    }

    if (exp * 1000 < Date.now()) {
      return;
    }

    dispatch({ type: "login-success", jwtData });
  }, []);

  function dispatchUser(message: MessageUser) {
    console.log(message);
    switch (message.type) {
      case "login":
        dispatch({ type: "login-pending" });
        login(baseUrl, message.details)
          .then((jwtData) => {
            localStorage.setItem("local-store-auth", JSON.stringify(jwtData));
            dispatch({ type: "login-success", jwtData });
          })
          .catch((error) => dispatch({ type: "login-failure", error }));
        return;
      case "login-manual":
        localStorage.setItem(
          "local-store-auth",
          JSON.stringify(message.jwtData),
        );
        dispatch({ type: "login-success", jwtData: message.jwtData });
        return;
      case "logout":
        localStorage.removeItem("local-store-auth");
        setLocation("/login");
        return dispatch({ type: "logout-success" });
      case "reset":
        return dispatch({ type: "reset" });
      case "register":
        dispatch({ type: "registration-pending" });
        register(baseUrl, message.details)
          .then(() => dispatch({ type: "registration-success" }))
          .catch((error) => dispatch({ type: "registration-failure", error }));
    }
  }

  return (
    <AuthContext.Provider value={{ model, dispatch: dispatchUser }}>
      {children}
    </AuthContext.Provider>
  );
}

function useSelector<Selected>(
  selector: (model: Model, dispatch: (x: MessageUser) => void) => Selected,
) {
  const { model, dispatch } = useContextAuth();
  return selector(model, dispatch);
}

export function useLoginStatus() {
  return useSelector((model) => model.login.status);
}

export function useRegistrationStatus() {
  return useSelector((model) => model.register.status);
}

export function useAccessToken() {
  return useSelector((model, dispatch) => {
    if (model.login.status === "success") {
      const jwtData = model.login.jwtData;

      const decoded = jwtDecode(jwtData.accessToken);
      const exp = decoded.exp;

      if (exp === undefined) {
        throw "exp missing from stored jwt";
      }

      if (exp * 1000 < Date.now()) {
        console.log("access token expired logging out");
        dispatch({ type: "logout" });
        throw "access token expired";
      }

      return jwtData.accessToken;
    }

    throw new Error("[ACCESS TOKEN UNAVAILABLE]: not logged in");
  });
}

function update(model: Model, message: MessageRuntime): Model {
  switch (message.type) {
    case "reset":
    case "logout-success":
      return { register: { status: "initial" }, login: { status: "initial" } };
    case "login-pending":
      return { ...model, login: { status: "pending" } };
    case "login-failure":
      return { ...model, login: { status: "failure", error: message.error } };
    case "login-success":
      return {
        ...model,
        login: { status: "success", jwtData: message.jwtData },
      };
    case "registration-pending":
      return { ...model, register: { status: "pending" } };
    case "registration-failure":
      return {
        ...model,
        register: { status: "failure", error: message.error },
      };
    case "registration-success":
      return { ...model, register: { status: "success" } };
  }
}
