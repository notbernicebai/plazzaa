import zod from "zod/v3";

import { StatusLoading } from "../../components/StatusLoading";
import { BasePage } from "../../components/BasePage";
import { FormHero, FormResetToken, FormRetry } from "../../components/Form";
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
import { sendToken } from "../../api";
import { useBaseUrl } from "../../stores/env";

export function ResetToken() {
  const baseUrl = useBaseUrl();
  const [, setLocation] = useLocation();

  const [submit, setSubmit] = useState<PendingResult<void, unknown> | null>(
    null,
  );

  return (
    <BasePage>
      <FormHero
        title="reset password"
        subtitle="Enter your email to receive a token"
      />

      {submit?.status === "pending" && <StatusLoading />}
      {submit?.status === "failure" && (
        <FormRetry
          text="unable to send token"
          handleClickRetry={() => setSubmit(null)}
        />
      )}
      {submit?.status === "success" && (
        <div className="p-6 flex-1 flex flex-col gap-2">
          <div className="flex-1 flex flex-col items-center justify-center gap-2">
            <CheckCheck className="size-16 text-plazzaa-primary" />
            <p className="font-medium text-gray-500">
              A token has been sent to your email
            </p>
          </div>
          <button
            onClick={() => setLocation("/reset-password")}
            className="w-full bg-plazzaa-primary rounded-md text-lg text-white font-semibold p-4 capitalize cursor-pointer"
          >
            i have recieved token
          </button>
          <button
            onClick={() => setSubmit(null)}
            className="text-gray-500 font-medium text-center"
          >
            Resend token
          </button>
        </div>
      )}

      {submit === null && (
        <FormResetToken
          handleSubmit={(event) => {
            event.preventDefault();

            const formData = new FormData(event.target as HTMLFormElement);

            const email = zod.string().parse(formData.get("email")?.toString());

            setSubmit(pending());
            sendToken(baseUrl, email)
              .then(() => setSubmit(success(undefined)))
              .catch(() => setSubmit(failure(undefined)));
          }}
        />
      )}
      <NavigationPageLogin />
    </BasePage>
  );
}
