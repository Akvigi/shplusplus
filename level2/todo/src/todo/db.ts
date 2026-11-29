import type { RawTodoItemType, TodoItemType } from "./type.ts";
import { Todos } from "./data.ts";

export const getTodoItems = (userId: string) => {
  return Todos.filter((i) => i.authorId === userId);
};

export const saveToDo = (item: RawTodoItemType, authorId: string) => {
  let id: number = 1;
  if (Todos.length > 0) {
    id = (Todos.at(-1) as TodoItemType).id + 1;
  }

  Todos.push({ ...item, id, checked: false, authorId });

  return id;
};
export const updateToDo = (item: TodoItemType, authorId: string) => {
  const index = Todos.findIndex(
    (i) => i.id === item.id && i.authorId === authorId,
  );

  if (index > -1) {
    Todos.splice(index, 1, { ...item, authorId });
  }

  return {
    ok: index > -1,
  };
};

export const deleteToDoByID = (id: TodoItemType["id"], authorId: string) => {
  const index = Todos.findIndex((v) => v.id === id && v.authorId === authorId);
  Todos.splice(index, 1);

  return id;
};
