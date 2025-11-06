type LoginDetailsKeys = "usernameOrEmail" | "password";
export type LoginDetails = Readonly<Record<LoginDetailsKeys, string>>;
