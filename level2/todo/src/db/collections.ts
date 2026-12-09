import { dataBaseClient } from "./db.ts";
import type { ServerTodoItemType } from "../todo/type.ts";
import { TODO_DB_COLLECTION_NAME } from "../todo/constant.ts";
import { USER_DB_COLLECTION_NAME } from "../auth/constant.ts";
import type { UserType } from "../auth/type.ts";

export const todoCollection = dataBaseClient
  .db(process.env.MONGODB_NAME)
  .collection<ServerTodoItemType>(TODO_DB_COLLECTION_NAME);
export const userCollection = dataBaseClient
  .db(process.env.MONGODB_NAME)
  .collection<UserType>(USER_DB_COLLECTION_NAME);
