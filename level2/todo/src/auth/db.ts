import type { AuthUser, UserType } from "./type.ts";
import { Users } from "./data.ts";
import { checkPassword, hashPassword } from "./helpers.ts";

export const getUsers = () => {
  return Users;
};

export const saveUser = (item: AuthUser) => {
  let ok = !Users.some((i) => i.login === item.login);

  if (ok) {
    Users.push({
      login: item.login,
      id: crypto.randomUUID(),
      pass: hashPassword(item.pass),
    });
  }

  return { ok };
};

export const checkLoginData = (user: AuthUser) => {
  const userInBase = Users.find((v) => v.login === user.login);
  let authorized = false;

  if (userInBase) {
    authorized = checkPassword(user.pass, userInBase.pass);
  }

  return { ok: authorized, id: userInBase?.id };
};
export const checkUserExistsById = (id: UserType["id"]) => {
  return !!Users.find((v) => v.id === id);
};
