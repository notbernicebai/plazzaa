import zod from "zod/v3";

import { StatusLoading } from "../../components/StatusLoading";
import { BasePage } from "../../components/BasePage";
import { FormHero, FormResetPassword, FormRetry } from "../../components/Form";
import { NavigationPageLogin } from "../../components/NavigationPage";
import {
  failure,
  pending,
  PendingResult,
  success,
} from "../../lib/awaited-result";
import { CheckCheck } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { resetPassword } from "../../api";
import { useBaseUrl } from "../../stores/env";

export function ResetPassword() {
  const baseUrl = useBaseUrl();
  const [, setLocation] = useLocation();

  const [submit, setSubmit] = useState<PendingResult<void, unknown> | null>(
    null,
  );

  return (
    <BasePage>
      <FormHero title="reset password" subtitle="Enter your new password" />

      {submit?.status === "pending" && <StatusLoading />}
      {submit?.status === "failure" && (
        <FormRetry
          text="unable to reset password"
          handleClickRetry={() => setSubmit(null)}
        />
      )}
      {submit?.status === "success" && (
        <div className="p-6 flex-1 flex flex-col gap-2">
          <div className="flex-1 flex flex-col items-center justify-center gap-2">
            <CheckCheck className="size-16 text-plazzaa-primary" />
            <p className="font-medium text-gray-500">
              your password has been reset
            </p>
          </div>
          <button
            onClick={() => setLocation("/login")}
            className="w-full bg-plazzaa-primary rounded-md text-lg text-white font-semibold p-4 capitalize cursor-pointer"
          >
            login
          </button>
        </div>
      )}

      {submit === null && (
        <FormResetPassword
          handleSubmit={(event) => {
            event.preventDefault();

            const formData = new FormData(event.target as HTMLFormElement);

            const usernameOrEmail = zod
              .string()
              .parse(formData.get("email")?.toString());

            const newPassword = zod
              .string()
              .parse(formData.get("password")?.toString());

            const otpCode = zod
              .string()
              .parse(formData.get("otpCode")?.toString());

            setSubmit(pending());
            resetPassword(baseUrl, { usernameOrEmail, newPassword, otpCode })
              .then(() => setSubmit(success(undefined)))
              .catch(() => setSubmit(failure(undefined)));
          }}
        />
      )}
      <NavigationPageLogin />
    </BasePage>
  );
}
