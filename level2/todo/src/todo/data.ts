import { isToDoItem, type ServerTodoItemType } from "./type.ts";
import { readFile, writeFile } from "fs/promises";
import { join } from "node:path";
import { ServerError } from "../helpers/error.ts";
import { mkdir } from "node:fs/promises";
import { createPromiseHandling } from "../helpers/promise.ts";

const storePath = join(import.meta.dirname, "..", "storage", "todo.json");

const promiseStore = createPromiseHandling();

export const loadTodos = async (): Promise<ServerTodoItemType[]> => {
  const json = await readFile(storePath, "utf8");
  const items = JSON.parse(json);

  if (!Array.isArray(items) || !items.every((i) => isToDoItem(i))) {
    throw new ServerError(400, "Items is corrupt");
  }

  return JSON.parse(json) as ServerTodoItemType[];
};

export const saveTodos = async (
  items: ServerTodoItemType[],
): Promise<{ ok: boolean }> => {
  if (!Array.isArray(items) || !items.every((i) => isToDoItem(i))) {
    throw new ServerError(400, "Items is corrupt");
  }

  await promiseStore.enqueuePromise(async () => {
    await mkdir(join(import.meta.dirname, "..", "storage"), {
      recursive: true,
    });
    await writeFile(storePath, JSON.stringify(items));
  });

  return { ok: true };
};
