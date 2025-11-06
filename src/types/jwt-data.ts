type JwtDataKeys =
  | "accessToken"
  | "expiresIn"
  | "refreshToken"
  | "refreshExpiresIn";

export type JwtData = Readonly<Record<JwtDataKeys, string>>;
