type RegistrationDetailsKeys =
  | "name"
  | "email"
  | "password"
  | "username"
  | "telephone";

export type RegistrationDetails = Readonly<
  Record<RegistrationDetailsKeys, string>
>;
