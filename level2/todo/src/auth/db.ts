import type { AuthUser, UserType } from "./type.ts";
import { checkPassword, hashPassword } from "./helpers.ts";
import { userCollection } from "../db/collections.ts";
import { ServerError } from "../helpers/error.ts";

export const saveUser = async (item: AuthUser) => {
  const userInBase = await userCollection.findOne({
    login: item.login,
  });
  if (userInBase) {
    throw new ServerError(409, "user exists");
  }
  await userCollection.insertOne({
    login: item.login,
    id: crypto.randomUUID(),
    pass: hashPassword(item.pass),
  });

  return { ok: true };
};

export const checkLoginData = async (
  user: AuthUser,
): Promise<{ ok: true; id: string } | { ok: false }> => {
  const userInBase = await userCollection.findOne({
    login: user.login,
  });
  let authorized = false;

  if (userInBase) {
    authorized = checkPassword(user.pass, userInBase.pass);
    return { ok: true, id: userInBase?.id };
  }

  return { ok: false };
};
export const checkUserExistsById = async (id: UserType["id"]) => {
  return !!(await userCollection.findOne({ id }));
};
