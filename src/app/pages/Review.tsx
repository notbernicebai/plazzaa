import zod from "zod/v3";
import { useState } from "react";
import { useParams } from "wouter";

import { StatusError } from "../../components/StatusError";
import { StatusLoading } from "../../components/StatusLoading";
import { BasePage } from "../../components/BasePage";
import { FormHero, FormRetry, FormReview } from "../../components/Form";
import {
  failure,
  pending,
  PendingResult,
  success,
} from "../../lib/awaited-result";
import { useBusiness } from "../../stores/data";
import { useBaseUrl } from "../../stores/env";
import { CheckCheck } from "lucide-react";
import { createReview } from "../../api";
import { useAccessToken, useLoginStatus } from "../../stores/auth";
import {
  NavigationPageReview,
  NavigationPageDefaultUser,
} from "../../components/NavigationPage";

export function Review() {
  const { id } = useParams();
  if (id === undefined) {
    return <StatusError text="missing id parameter" />;
  }

  const baseUrl = useBaseUrl();
  const accessToken = useAccessToken();
  const business = useBusiness(id);

  const [submit, setSubmit] = useState<PendingResult<void, unknown> | null>(
    null,
  );

  return (
    <BasePage>
      <FormHero
        title="review"
        subtitle={`write a review about ${business.name}`}
      />

      {submit?.status === "pending" && <StatusLoading />}
      {submit?.status === "failure" && (
        <FormRetry
          text="unable to submit your review"
          handleClickRetry={() => setSubmit(null)}
        />
      )}
      {submit?.status === "success" && (
        <div className="flex-1 flex flex-col items-center justify-center gap-2">
          <CheckCheck className="size-16 text-plazzaa-primary" />
          <p className="font-medium text-gray-500">Thank you for your review</p>
        </div>
      )}

      {submit === null && (
        <FormReview
          handleSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.target as HTMLFormElement);
            console.log(formData);

            const reviewBody = zod
              .string()
              .parse(formData.get("review")?.toString());
            const reviewRating = zod.coerce
              .number()
              .parse(formData.get("rating")?.toString());

            setSubmit(pending());
            createReview(baseUrl, accessToken, business.id, {
              reviewRating,
              reviewBody,
            })
              .then(() => setSubmit(success(undefined)))
              .catch((error) => setSubmit(failure(error)));
          }}
        />
      )}

      <Authenticated>
        <NavigationPageDefaultUser />
      </Authenticated>

      <Unauthenticated>
        <NavigationPageReview />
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
