import { join } from "node:path";
import { createPromiseHandling } from "../helpers/promise.ts";
import { mkdir, readFile } from "node:fs/promises";
import { isStoredUser, type UserType } from "./type.ts";
import { ServerError } from "../helpers/error.ts";
import { writeFile } from "fs/promises";

const storePath = join(import.meta.dirname, "..", "storage", "users.json");
const promiseStore = createPromiseHandling();

export const loadUsers = async () => {
  const json = await readFile(storePath, "utf8");
  const users = JSON.parse(json);

  if (!Array.isArray(users) || !users.every((u) => isStoredUser(u))) {
    throw new ServerError(500, "Users corrupt");
  }

  return users;
};
export const loadUser = async (userId: string) => {
  const user = (await loadUsers()).find((i) => i.id === userId);

  if (!user) {
    throw new ServerError(400, "wrong credentials");
  }

  return user;
};
export const saveUserToStore = async (user: UserType) => {
  if (!isStoredUser(user)) {
    throw new ServerError(403, "data is invalid");
  }

  const users = await loadUsers();

  if (users.some((i) => i.login === user.login)) {
    throw new ServerError(400, "user exists");
  }

  users.push(user);

  await promiseStore.enqueuePromise(async () => {
    await mkdir(join(import.meta.dirname, "..", "storage"), {
      recursive: true,
    });
    await writeFile(storePath, JSON.stringify(users));
  });

  return user;
};
