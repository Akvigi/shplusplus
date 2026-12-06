import type { AuthUser, UserType } from "./type.ts";
import { loadUsers, saveUserToStore } from "./data.ts";
import { checkPassword, hashPassword } from "./helpers.ts";

export const getUsers = () => {
  return loadUsers();
};

export const saveUser = async (item: AuthUser) => {
  await saveUserToStore({
    login: item.login,
    id: crypto.randomUUID(),
    pass: hashPassword(item.pass),
  });

  return { ok: true };
};

export const checkLoginData = async (user: AuthUser) => {
  const userInBase = (await loadUsers()).find((v) => v.login === user.login);
  let authorized = false;

  if (userInBase) {
    authorized = checkPassword(user.pass, userInBase.pass);
  }

  return { ok: authorized, id: userInBase?.id };
};
export const checkUserExistsById = async (id: UserType["id"]) => {
  return !!(await getUsers()).find((v) => v.id === id);
};
