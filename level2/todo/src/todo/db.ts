import { isToDoItem, type RawTodoItemType, type TodoItemType } from "./type.ts";
import { loadTodos, saveTodos } from "./data.ts";
import { ServerError } from "../helpers/error.ts";

export const getTodoItems = async (userId: string) => {
  return (await loadTodos()).filter((i) => i.authorId === userId);
};

export const saveToDo = async (item: RawTodoItemType, authorId: string) => {
  let id: number = 1;

  const todos = await loadTodos();

  if (todos.length > 0) {
    id = (todos.at(-1) as TodoItemType).id + 1;
  }

  todos.push({ ...item, id, checked: false, authorId });

  await saveTodos(todos);

  return id;
};
export const updateToDo = async (item: TodoItemType, authorId: string) => {
  if (!isToDoItem(item)) {
    throw new ServerError(400, "data is corrupted");
  }

  // const todos = await dataBaseClient.();
  const todos = await loadTodos();
  const index = todos.findIndex(
    (i) => i.id === item.id && i.authorId === authorId,
  );

  if (index === -1) {
    throw new ServerError(404, "Not found");
  }

  todos.splice(index, 1, { ...item, authorId });

  await saveTodos(todos);

  return {
    ok: index > -1,
  };
};

export const deleteToDoByID = async (
  id: TodoItemType["id"],
  authorId: string,
) => {
  if (isNaN(id) || !authorId) {
    throw new ServerError(404, "Not found");
  }

  const todos = await loadTodos();
  const index = todos.findIndex((v) => v.id === id && v.authorId === authorId);

  if (index === -1) {
    throw new ServerError(404, "Not found");
  }

  todos.splice(index, 1);
  await saveTodos(todos);

  return id;
};
