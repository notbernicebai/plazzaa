export type UserProfile = Readonly<{
  id: string;
  name: string;
  email: string;
  gender: string;
  ownerId: string;
  username: string;
  telephone: string;
  userAccountId: string;
  lastLoginOn: Date;
  loginStatus: "FIRST" | "MEMBER";
  locationsOfInterests: readonly Readonly<Record<"name", string>>[];
  serviceTypesInterestedIn: readonly Readonly<
    Record<"name" | "category", string>
  >[];
}>;
