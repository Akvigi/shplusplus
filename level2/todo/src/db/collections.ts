import { mongoClient } from "./db.ts";
import type { ServerTodoItemType } from "../todo/type.ts";
import { TODO_DB_COLLECTION_NAME } from "../todo/constant.ts";
import { USER_DB_COLLECTION_NAME } from "../auth/constant.ts";
import type { UserType } from "../auth/type.ts";
import { getConfig } from "../config.ts";

export const todoCollection = mongoClient
  .db(getConfig().mongoName)
  .collection<ServerTodoItemType>(TODO_DB_COLLECTION_NAME);
export const userCollection = mongoClient
  .db(getConfig().mongoName)
  .collection<UserType>(USER_DB_COLLECTION_NAME);
