import type { RawTodoItemType, TodoItemType } from "./type.ts";
import { Todos } from "./data.ts";

export const getTodoItems = () => {
  return Todos;
};

export const saveToDo = (item: RawTodoItemType) => {
  let id: number = 0;
  if (Todos.length > 0) {
    id = (Todos.at(-1) as TodoItemType).id + 1;
  }

  Todos.push({ ...item, id, checked: false });

  return id;
};
export const updateToDo = (item: TodoItemType) => {
  const index = Todos.findIndex((i) => i.id === item.id);

  if (index > -1) {
    Todos.splice(index, 1, { ...item });
  }

  return {
    ok: index > -1,
  };
};

export const deleteToDoByID = (id: TodoItemType["id"]) => {
  const index = Todos.findIndex((v) => v.id === id);
  Todos.splice(index, 1);

  return id;
};
