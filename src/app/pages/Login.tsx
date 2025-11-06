import zod from "zod/v3";
import { useEffect } from "react";
import { useLocation } from "wouter";

import { useContextAuth } from "../../stores/auth";
import { BasePage } from "../../components/BasePage";
import { FormHero, FormLogin, FormRetry } from "../../components/Form";
import { NavigationPageLogin } from "../../components/NavigationPage";
import { StatusLoading } from "../../components/StatusLoading";

export function Login() {
  const { model, dispatch } = useContextAuth();

  const [_, setLocation] = useLocation();

  useEffect(() => {
    if (model.login.status === "success") {
      setLocation("/my-plazzaa");
    }
  }, [model.login.status]);

  return (
    <BasePage>
      <FormHero title="login" subtitle="Enter your details to login" />

      {model.login.status === "pending" && <StatusLoading />}
      {model.login.status === "failure" && (
        <FormRetry
          text="login unsuccessful"
          handleClickRetry={() => dispatch({ type: "reset" })}
        />
      )}

      {model.login.status === "initial" && (
        <FormLogin
          handleSubmit={(event) => {
            event.preventDefault();

            const formData = new FormData(event.target as HTMLFormElement);

            const usernameOrEmail = zod
              .string()
              .parse(formData.get("usernameOrEmail")?.toString());

            const password = zod
              .string()
              .parse(formData.get("password")?.toString());

            dispatch({ type: "login", details: { usernameOrEmail, password } });
          }}
        />
      )}

      <NavigationPageLogin />
    </BasePage>
  );
}
