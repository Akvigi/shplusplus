import { isToDoItem, type RawTodoItemType, type TodoItemType } from "./type.ts";
import { ServerError } from "../helpers/error.ts";
import { todoCollection } from "../db/collections.ts";

export const getTodoItems = async (userId: string) => {
  return await todoCollection.find({ authorId: userId }).toArray();
};

export const saveToDo = async (item: RawTodoItemType, authorId: string) => {
  const id = crypto.randomUUID();

  await todoCollection.insertOne({ ...item, id, checked: false, authorId });

  return id;
};
export const updateToDo = async (item: TodoItemType, authorId: string) => {
  if (!isToDoItem(item)) {
    throw new ServerError(400, "data is corrupted");
  }

  await todoCollection.replaceOne(
    { authorId, id: item.id },
    { ...item, authorId },
  );

  return {
    ok: true,
  };
};

export const deleteToDoByID = async (
  id: TodoItemType["id"],
  authorId: string,
) => {
  if (!id || !authorId) {
    throw new ServerError(404, "Not found");
  }

  const res = await todoCollection.deleteOne({ authorId, id });

  return res.deletedCount > 0;
};
