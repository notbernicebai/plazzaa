import zod from "zod/v3";
import { useLocation } from "wouter";
import { useState } from "react";

import * as option from "fp-ts/Option";
import * as either from "fp-ts/Either";
import * as predicate from "fp-ts/Predicate";
import * as str from "fp-ts/string";
import * as func from "fp-ts/function";
import * as array from "fp-ts/Array";

import { Business, FiltersSearch } from "../../../types";
import {
  applyFilters,
  concat,
  empty,
  toString,
} from "../../../hooks/filters-search";

import { BasePage } from "../../../components/BasePage";
import { PageTitle } from "../../../components/PageTitle";
import { Authenticated, Unauthenticated } from "../../../components/Auth";
import {
  NavigationPageDefault,
  NavigationPageDefaultUser,
} from "../../../components/NavigationPage";

import { QuestionVibe } from "./QuestionVibe";
import { QuestionBudget } from "./QuestionBudget";
import { QuestionTown } from "./QuestionTown";
import { QuestionMustHaves } from "./QuestionMustHaves";
import { QuestionGroupSize } from "./QuestionGroupSize";
import {
  Check,
  CheckCheck,
  LoaderCircle,
  Mail,
  TriangleAlert,
} from "lucide-react";
import {
  sendBusinessesToUser,
  sendRecommendationsResponse,
} from "../../../api";
import { useBaseUrl } from "../../../stores/env";
import { useBusinesses } from "../../../stores/data";

export function Recommendations() {
  const baseUrl = useBaseUrl();
  const [, setLocation] = useLocation();
  const [status, setStatus] = useState<
    "initial" | "pending" | "success" | "failure"
  >("initial");

  const [budget] = useState<FiltersSearch>(empty());
  const [groupSize, setGroupSize] = useState<FiltersSearch>(empty());
  const [town, setTown] = useState<FiltersSearch>(empty());
  const [mustHaves, setMustHaves] = useState<FiltersSearch>(empty());
  const [vibe, setVibe] = useState<FiltersSearch>(empty());

  type FieldEmail = either.Either<string, string>;
  const [email, setEmail] = useState<FieldEmail>(either.left(""));
  const [showUserData, setShowUserData] = useState(false);

  const filters = [budget, groupSize, town, mustHaves, vibe].reduce(
    concat,
    empty(),
  );

  const businesses = useBusinesses();

  type Answer = Readonly<{ question: string; answers: readonly string[] }>;

  const [answerBudget, setAnswerBudget] = useState<option.Option<Answer>>(
    option.none,
  );
  const [answerGroupSize, setAnswerGroupSize] = useState<option.Option<Answer>>(
    option.none,
  );
  const [answerTown, setAnswerTown] = useState<option.Option<Answer>>(
    option.none,
  );
  const [answerMustHaves, setAnswerMustHaves] = useState<option.Option<Answer>>(
    option.none,
  );
  const [answerVibe, setAnswerVibe] = useState<option.Option<Answer>>(
    option.none,
  );

  return (
    <BasePage>
      <PageTitle title="recommendations" />

      <section className="p-6 flex flex-col gap-8">
        <QuestionVibe handleFilters={setVibe} handleAnswers={setAnswerVibe} />
        <QuestionTown handleFilters={setTown} handleAnswers={setAnswerTown} />
        <QuestionBudget
          handleFilters={() => {}}
          handleAnswers={setAnswerBudget}
        />
        <QuestionMustHaves
          handleFilters={setMustHaves}
          handleAnswers={setAnswerMustHaves}
        />
        <QuestionGroupSize
          handleFilters={setGroupSize}
          handleAnswers={setAnswerGroupSize}
        />

        <UserData
          email={email}
          handleEmail={setEmail}
          open={showUserData}
          handleOpen={setShowUserData}
        />

        {!showUserData && (
          <>
            <button
              onClick={() => {
                setLocation(`/search?${toString(filters)}`);
              }}
              className="bg-plazzaa-primary py-4 text-sm text-white font-medium capitalize rounded-lg"
            >
              show me recommendations
            </button>
          </>
        )}

        {showUserData && either.isLeft(email) && (
          <button
            onClick={() => {}}
            className="bg-red-500 opacity-50 cursor-not-allowed py-4 text-sm text-white font-medium capitalize rounded-lg"
          >
            show me recommendations
          </button>
        )}

        {showUserData && either.isRight(email) && (
          <button
            onClick={() => {
              setStatus("pending");

              if (showUserData && either.isLeft(email)) {
                console.warn("userdata invalid can not send email");
                return;
              }

              function renderBusinessEmailHtml(business: Business): string {
                return `
                <table cellpadding="0" cellspacing="0" border="0" width="100%" style="font-family: arial, sans-serif; margin-bottom: 20px;">
                  <tr>
                    <td style="font-size: 18px; font-weight: bold;">${business.name}</td>
                  </tr>

                  <tr>
                    <td style="font-size: 14px; color: #555;">
                      <a href="https://plazzaa.com/business/${business.id}">Go To Business</a> &nbsp;|
                      Telephone: <a href="tel:${business.telephone}"> ${business.telephone} </a> &nbsp;|
                      Address: <a href="https://maps.google.com/?q=${business.street}"> ${business.street} </a> 
                    </td>
                  </tr>

                  <tr>
                    <td style="font-size: 14px; color: #555;">
                      Category: ${business.businessCategory[0]}
                    </td>
                  </tr>

                  <tr>
                    <td style="font-size: 14px; color: #555;">
                      Tags: ${business.themes.map((theme) => theme.name).join(" | ")}
                    </td>
                  </tr>
                </table>
                `.trim();
              }

              function renderBusinessesEmailHtml(
                businesses: readonly Business[],
              ): string {
                const businessBlocks = businesses
                  .map(renderBusinessEmailHtml)
                  .join(
                    '\n<hr style="border: none; border-top: 1px solid #ccc; margin: 20px 0;" />\n',
                  );

                return `
                <div style="padding: 20px; font-family: Arial, sans-serif;">
                  ${businessBlocks}
                </div>
              `.trim();
              }

              function renderAnswerEmailHtml(answer: Answer): string {
                const answersHtml = answer.answers
                  .map((a) => `<li style="margin-bottom: 4px;">${a}</li>`)
                  .join("\n");

                return `
                <table cellpadding="0" cellspacing="0" border="0" width="100%" style="font-family: Arial, sans-serif; margin-bottom: 20px;">
                  <tr>
                    <td style="font-size: 16px; font-weight: bold; padding-bottom: 6px;">${answer.question}</td>
            
                  </tr>
                  <tr>
                    <td>
                      <ul style="padding-left: 20px; margin: 0; font-size: 14px; color: #333;">
                        ${answersHtml}
                      </ul>
                    </td>
                  </tr>
                </table>
                `.trim();
              }

              function renderAnswersEmailHtml(
                answers: readonly Answer[],
              ): string {
                const answerBlocks = answers
                  .map(renderAnswerEmailHtml)
                  .join(
                    '\n<hr style="border: none; border-top: 1px solid #ccc; margin: 20px 0;" />\n',
                  );

                return `
                  <div style="padding: 20px; font-family: Arial, sans-serif;">
                    ${answerBlocks}
                  </div>
                `.trim();
              }

              const filtered = applyFilters(filters, businesses);

              const toUser = sendBusinessesToUser(
                baseUrl,
                either.getOrElse(() => "not provided")(email),
                renderBusinessesEmailHtml(filtered),
              );

              const toPlazzaa = sendRecommendationsResponse(
                baseUrl,
                {
                  name: "Anonymous User",
                  email: either.getOrElse(() => "not provide")(email),
                },
                {
                  id: crypto.randomUUID(),
                  email: "hello@plazzaa.com",
                },
                `
                <h1> User Response to recommendations from </h1>
                ${renderAnswersEmailHtml(
                  array.compact([
                    answerBudget,
                    answerGroupSize,
                    answerTown,
                    answerMustHaves,
                    answerVibe,
                  ]),
                )}
                `,
              );

              Promise.all([toUser, toPlazzaa])
                .then(() => {
                  console.log("mail sent");
                  setStatus("success");
                  setLocation(`/search?${toString(filters)}`);
                })
                .catch((error) => {
                  setStatus(error);
                  console.error(error);
                  setLocation(`/search?${toString(filters)}`);
                });
            }}
            className="flex justify-center items-center bg-plazzaa-primary py-4 text-sm text-white font-medium capitalize rounded-lg"
          >
            {status === "pending" && <LoaderCircle className="animate-spin" />}
            {status === "initial" && <span>show me recommendations</span>}
            {status === "success" && <CheckCheck className="text-white" />}
            {status === "failure" && <TriangleAlert className="text-red-500" />}
          </button>
        )}
      </section>

      <Authenticated>
        <NavigationPageDefaultUser />
      </Authenticated>

      <Unauthenticated>
        <NavigationPageDefault />
      </Unauthenticated>
    </BasePage>
  );
}

function UserData({
  email,
  handleEmail,
  open,
  handleOpen,
}: {
  open: boolean;
  email: either.Either<string, string>;
  handleOpen: (open: boolean) => void;
  handleEmail: (email: either.Either<string, string>) => void;
}) {
  return (
    <div className="bg-blue-50 rounded-xl p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-sm font-semibold text-plazzaa-primary">
          Want to save or share your picks
        </h2>
        <button
          onClick={() => handleOpen(!open)}
          className="h-4 aspect-square border border-plazzaa-primary rounded-sm"
        >
          {open && <Check className="h-full w-full" />}
        </button>
      </div>

      <div className="h-2" />

      <p className="text-[10px] text-gray-500">
        Add your email and we'll send your recommendations straight to your
        inbox so you can access or share them anytime.
      </p>

      {open && (
        <>
          <div className="h-4" />
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              {either.isLeft(email) && (
                <div className="text-red-500 text-[10px] font-medium">
                  Please enter a valid email!
                </div>
              )}
              <div
                className={`
                  rounded-lg
                  p-2 flex justify-between items-center gap-2 bg-white border 
                  ${either.isLeft(email) ? "border-red-500" : "border-gray-300"}
                `}
              >
                <Mail className="size-4 text-plazzaa-primary" />
                <input
                  type="email"
                  value={either.getOrElse(func.identity)(email)}
                  onChange={(event) => {
                    const isNonEmpty = predicate.not(str.isEmpty);
                    const isValidEmail = (value: string) => {
                      return zod.string().email().safeParse(value).success;
                    };

                    const parseNonEmpty = either.fromPredicate(
                      isNonEmpty,
                      func.identity,
                    );
                    const parseEmail = either.fromPredicate(
                      isValidEmail,
                      func.identity,
                    );

                    const inspect = func.pipe(
                      event.target.value,
                      either.right,
                      either.flatMap(parseNonEmpty),
                      either.flatMap(parseEmail),
                    );

                    handleEmail(inspect);
                  }}
                  placeholder="Enter your email"
                  className="w-48 flex-1 bg-transparent focus:outline-none focus:border-none text-xs font-medium text-gray-500"
                />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
