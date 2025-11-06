import zod from "zod/v3";
import { useParams } from "wouter";
import { useBusiness } from "../../stores/data";

import { BasePage } from "../../components/BasePage";
import { StatusError } from "../../components/StatusError";
import { StatusLoading } from "../../components/StatusLoading";
import { FormFeedback, FormHero, FormRetry } from "../../components/Form";
import {
  NavigationPageFeedback,
  NavigationPageDefaultUser,
} from "../../components/NavigationPage";
import { sendUserFeedback } from "../../api";
import { useBaseUrl } from "../../stores/env";
import {
  failure,
  pending,
  PendingResult,
  success,
} from "../../lib/awaited-result";
import { useState } from "react";
import { CheckCheck } from "lucide-react";
import { useLoginStatus } from "../../stores/auth";

export function Feedback() {
  const { id } = useParams();
  if (id === undefined) {
    return <StatusError text="missing id parameter" />;
  }

  const baseUrl = useBaseUrl();
  const business = useBusiness(id);

  const [submit, setSubmit] = useState<PendingResult<void, unknown> | null>(
    null,
  );

  return (
    <BasePage>
      <FormHero
        title="feedback"
        subtitle={`Give feedback on ${business.name}`}
      />

      {submit?.status === "pending" && <StatusLoading />}
      {submit?.status === "failure" && (
        <FormRetry
          text="unable to submit feedback"
          handleClickRetry={() => setSubmit(null)}
        />
      )}
      {submit?.status === "success" && (
        <div className="flex-1 flex flex-col items-center justify-center gap-2">
          <CheckCheck className="size-16 text-plazzaa-primary" />
          <p className="font-medium text-gray-500">
            Thank you for your feedback
          </p>
        </div>
      )}

      {submit === null && (
        <FormFeedback
          handleSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.target as HTMLFormElement);
            const name = zod.string().parse(formData.get("name")?.toString());
            const email = zod.string().parse(formData.get("email")?.toString());
            const feedback = zod
              .string()
              .parse(formData.get("feedback")?.toString());

            const from = { email, name };
            const to = { id: business.id, email: "hello@plazzaa.com" };

            setSubmit(pending());
            sendUserFeedback(baseUrl, from, to, feedback)
              .then(() => setSubmit(success(undefined)))
              .catch((error) => setSubmit(failure(error)));
          }}
        />
      )}

      <Authenticated>
        <NavigationPageDefaultUser />
      </Authenticated>

      <Unauthenticated>
        <NavigationPageFeedback />
      </Unauthenticated>
    </BasePage>
  );
}

function Authenticated({ children }: { children: React.ReactNode }) {
  const authenticated = useLoginStatus() === "success";
  return authenticated && <>{children}</>;
}

function Unauthenticated({ children }: { children: React.ReactNode }) {
  const authenticated = useLoginStatus() === "success";
  return authenticated || <>{children}</>;
}
