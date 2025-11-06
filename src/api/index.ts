import zod from "zod/v3";

import {
  type Business,
  type Category,
  type EnvironmentVariables,
  type Theme,
  type UserProfile,
  type UserPreference,
  type JwtData,
  type BusinessWithReviewsAndServices,
  type LoginDetails,
  type RegistrationDetails,
  Review,
} from "../types";

import {
  JwtData as SchemaJwtData,
  Business as SchemaBusiness,
  Category as SchemaCategory,
  EnvironmentVariables as SchemaEnvironmentVariables,
  Theme as SchemaTheme,
  Review as SchemaReview,
  Service as SchemaService,
  UserProfile as SchemaUserProfile,
  UserPreference as SchemaUserPreference,
  PlazzaaResponseCollection,
  partionParse,
  PlazzaaResponse,
} from "./schemas";

import { parseEnvironmentString } from "../lib/parse-env-string";

export async function fetchEnvironmentVariables(): Promise<EnvironmentVariables> {
  const headers = { Accept: "text/plain" };
  const response = await fetch("/.env", { headers });
  if (!response.ok) throw response;
  const text = await response.text();
  return SchemaEnvironmentVariables.parse(parseEnvironmentString(text));
}

type FetchCollection<T> = (
  baseUrl: string,
  parameters: QueryParameters,
) => Promise<T[]>;

export function fetchAll<T>(
  f: FetchCollection<T>,
): (baseUrl: string, pageSize?: number) => Promise<T[]> {
  return async function (
    baseUrl: string,
    pageSize: number = 100,
  ): Promise<T[]> {
    const collection: T[] = [];

    for (let startAt = 0; ; startAt += pageSize) {
      const batch = await f(baseUrl, { startAt, pageSize });
      if (batch.length === 0) break;
      collection.push(...batch);
    }

    return collection;
  };
}

type QueryParameters = Readonly<{
  startAt: number;
  pageSize: number;
}>;

export async function fetchThemes(
  baseUrl: string,
  { startAt, pageSize }: QueryParameters,
): Promise<Theme[]> {
  const path = `/catalog/themes?startAt=${startAt}&pageSize=${pageSize}`;
  const response = await fetch(`${baseUrl}${path}`);
  if (!response.ok) throw response;
  const json = await response.json();
  const { data } = PlazzaaResponse.parse(json);
  return SchemaTheme.array().parse(data);
}

export async function fetchBusinesses(
  baseUrl: string,
  { startAt, pageSize }: QueryParameters,
): Promise<Business[]> {
  const path = `/catalog/externalorganisation?startAt=${startAt}&pageSize=${pageSize}`;
  const response = await fetch(`${baseUrl}${path}`);
  if (!response.ok) throw response;
  const json = await response.json();
  const { data } = PlazzaaResponseCollection.parse(json);
  const [valid, invalid] = partionParse(SchemaBusiness, data);
  if (invalid.length !== 0) {
    console.warn(`${invalid.length}(s) FAILED SCHEMA VALIDATION`);
    console.warn(invalid);
  }
  return valid;
}

export async function fetchCategories(
  baseUrl: string,
  { startAt, pageSize }: QueryParameters,
): Promise<Category[]> {
  const path = `/catalog/services/categories?startAt=${startAt}&pageSize=${pageSize}`;
  const response = await fetch(`${baseUrl}${path}`);
  const json = await response.json();
  const { data } = PlazzaaResponseCollection.parse(json);
  const [valid] = partionParse(SchemaCategory, data);
  return valid;
}

export const fetchAllThemes = fetchAll(fetchThemes);
export const fetchAllCategories = fetchAll(fetchCategories);
export const fetchAllBusinesses = fetchAll(fetchBusinesses);

export async function fetchBusiness(
  baseUrl: string,
  businessId: string,
): Promise<BusinessWithReviewsAndServices> {
  const path = `/catalog/externalorganisation/${businessId}/offerings`;
  const response = await fetch(`${baseUrl}${path}`);
  if (!response.ok) throw response;
  const json = await response.json();
  const { data } = PlazzaaResponseCollection.parse(json);
  return SchemaBusiness.extend({
    services: SchemaService.array(),
    reviews: SchemaReview.array(),
  })
    .array()
    .length(1)
    .parse(data)[0];
}

export async function sendUserFeedback(
  baseUrl: string,
  from: Readonly<Record<"email" | "name", string>>,
  to: Readonly<Record<"id" | "email", string>>,
  text: string,
): Promise<void> {
  const path = "/communication/messages";
  const headers = {
    "Content-Type": "application/json",
  };
  const body = JSON.stringify({
    text,
    about: `Feedback from: ${from.name} (email: ${from.email})`,
    recipients: [{ id: to.id, email: to.email }],
    deliveryChannels: ["EMAIL"],
    ccRecipients: [],
    schedule: {
      repeatCount: 1,
      repeatFrequency: "NONE",
      startDate: new Date().toISOString().split(".")[0],
    },
  });
  const config = { method: "POST", body, headers };

  const response = await fetch(`${baseUrl}${path}`, config);
  if (!response.ok) throw response;
}

export async function sendRecommendationsResponse(
  baseUrl: string,
  from: Readonly<Record<"email" | "name", string>>,
  to: Readonly<Record<"id" | "email", string>>,
  text: string,
): Promise<void> {
  const path = "/communication/messages";
  const headers = {
    "Content-Type": "application/json",
  };

  const body = JSON.stringify({
    text,
    about: `Recommendation responses from: ${from.name} (email: ${from.email})`,
    recipients: [
      { id: to.id, email: "hello@plazzaa.com" },
      { id: crypto.randomUUID(), email: "msenbai@gmail.com" },
    ],
    deliveryChannels: ["EMAIL"],
    ccRecipients: [],
    schedule: {
      repeatCount: 1,
      repeatFrequency: "NONE",
      startDate: new Date().toISOString().split(".")[0],
    },
  });

  const config = { method: "POST", body, headers };

  const response = await fetch(`${baseUrl}${path}`, config);
  if (!response.ok) throw response;
}

export async function sendBusinessesToUser(
  baseUrl: string,
  to: string,
  text: string,
): Promise<void> {
  const path = "/communication/messages";
  const headers = {
    "Content-Type": "application/json",
  };

  const body = JSON.stringify({
    text,
    about: `Plazzaa: Recommended businesses for you`,
    recipients: [
      { id: crypto.randomUUID(), email: to },
      { id: crypto.randomUUID(), email: "msenbai@gmail.com" },
    ],
    deliveryChannels: ["EMAIL"],
    ccRecipients: [],
    schedule: {
      repeatCount: 1,
      repeatFrequency: "NONE",
      startDate: new Date().toISOString().split(".")[0],
    },
  });

  const config = { method: "POST", body, headers };

  const response = await fetch(`${baseUrl}${path}`, config);
  if (!response.ok) throw response;
}

export async function register(
  baseUrl: string,
  details: RegistrationDetails,
): Promise<void> {
  const path = "/auth/register";
  const headers = {
    "Content-Type": "application/json",
  };

  const body = JSON.stringify({
    agent: {
      agentType: "PLATFORM_USER",
      name: details.name,
      email: details.email,
      username: details.username,
      telephone: details.telephone,
    },
    password: details.password,
  });
  const config = { method: "POST", body, headers };

  const response = await fetch(`${baseUrl}${path}`, config);
  if (response.ok) return;

  const { data } = await response.json();

  if (data.detail.includes("409")) {
    throw "conflict";
  }

  throw "unknown";
}

export async function login(
  baseUrl: string,
  details: LoginDetails,
): Promise<JwtData> {
  const path = "/auth/login";
  const body = JSON.stringify(details);
  const headers = { "Content-Type": "application/json" };
  const config = { method: "POST", body, headers };

  const response = await fetch(`${baseUrl}${path}`, config);
  if (!response.ok) throw response;
  const json = await response.json();
  const { data } = PlazzaaResponse.parse(json);
  return SchemaJwtData.parse(data);
}

export async function sendToken(baseUrl: string, email: string): Promise<void> {
  const path = "/auth/forgotpassword";
  const details = { usernameOrEmail: email };
  const body = JSON.stringify(details);
  const headers = { "Content-Type": "application/json" };
  const config = { method: "POST", body, headers };

  const response = await fetch(`${baseUrl}${path}`, config);
  if (!response.ok) throw response;
}

export async function resetPassword(
  baseUrl: string,
  details: Record<"usernameOrEmail" | "otpCode" | "newPassword", string>,
): Promise<void> {
  const path = "/auth/resetpassword";
  const body = JSON.stringify(details);
  const headers = { "Content-Type": "application/json" };
  const config = { method: "POST", body, headers };

  const response = await fetch(`${baseUrl}${path}`, config);
  if (!response.ok) throw response;
}

export async function fetchUserProfile(
  baseUrl: string,
  accessToken: string,
): Promise<UserProfile> {
  const path = `/core/userprofiles/me`;
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };
  const config = { method: "GET", headers };

  const response = await fetch(`${baseUrl}${path}`, config);
  if (!response.ok) throw response;
  const json = await response.json();
  const { data } = PlazzaaResponse.parse(json);
  return SchemaUserProfile.parse(data);
}

export async function updateUserProfile(
  baseUrl: string,
  accessToken: string,
  profile: UserProfile,
): Promise<void> {
  const path = `/core/userprofiles/${profile.id}`;
  const body = JSON.stringify(profile);
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };
  const config = { method: "PUT", body, headers };

  const response = await fetch(`${baseUrl}${path}`, config);

  if (!response.ok) throw response;
}

export async function fetchUserPreferences(
  baseUrl: string,
  accessToken: string,
): Promise<readonly UserPreference[]> {
  const path = `/core/userpreferences/me`;
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };
  const config = { method: "GET", headers };

  const response = await fetch(`${baseUrl}${path}`, config);
  if (!response.ok) throw response;
  const json = await response.json();
  const { data } = PlazzaaResponseCollection.parse(json);
  const [valid] = partionParse(SchemaUserPreference, data);
  return valid;
}

export async function addUserPreference(
  baseUrl: string,
  accessToken: string,
  preference: Readonly<Record<"resourceId" | "resourceName", string>>,
): Promise<Readonly<{ id: string }>> {
  const path = "/core/userpreferences/me";
  const resourceType = "EXTERNAL_ORGANISATION";
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };
  const body = JSON.stringify({ resourceType, ...preference });
  const config = { method: "POST", headers, body };

  const response = await fetch(`${baseUrl}${path}`, config);
  if (!response.ok) throw response;
  const json = await response.json();
  const { data } = PlazzaaResponse.parse(json);
  return zod.object({ id: zod.string().uuid() }).parse(data);
}

export async function removeUserPreference(
  baseUrl: string,
  accessToken: string,
  resourceId: string,
): Promise<void> {
  const path = `/core/userpreferences/${resourceId}`;
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };
  const config = { method: "DELETE", headers };

  const response = await fetch(`${baseUrl}${path}`, config);
  if (!response.ok) throw response;
}

type ReviewDetails = {
  reviewRating: number;
  reviewBody: string;
};

export async function createReview(
  baseUrl: string,
  accessToken: string,
  businessId: string,
  details: ReviewDetails,
): Promise<void> {
  const path = `/catalog/externalorganisation/${businessId}/reviews`;
  const body = JSON.stringify(details);
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };
  const config = { method: "POST", body, headers };

  const response = await fetch(`${baseUrl}${path}`, config);
  if (!response.ok) throw response;
}

export async function fetchReview(
  baseUrl: string,
  reviewId: string,
): Promise<Review> {
  const path = `/catalog/reviews/${reviewId}`;
  const headers = { "Content-Type": "application/json" };
  const config = { method: "GET", headers };

  const response = await fetch(`${baseUrl}${path}`, config);
  if (!response.ok) throw response;
  const json = await response.json();
  const { data } = PlazzaaResponse.parse(json);
  return SchemaReview.parse(data);
}
