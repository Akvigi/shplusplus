export interface AuthUser {
  login: string;
  pass: string;
}

export const isAuthUser = (value: unknown): value is AuthUser => {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.login === "string" &&
    v.login.trim() !== "" &&
    typeof v.pass === "string" &&
    v.pass !== ""
  );
};
export const isStoredUser = (value: unknown): value is UserType => {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.login === "string" &&
    v.login.trim() !== "" &&
    typeof v.pass === "string" &&
    v.pass !== "" &&
    typeof v.id === "string" &&
    v.id !== ""
  );
};

export interface UserType {
  id: string;
  login: string;
  pass: string;
}
