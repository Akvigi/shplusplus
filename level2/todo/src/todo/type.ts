export interface RawTodoItemType {
  text: string;
}

export interface TodoItemType extends RawTodoItemType {
  id: string;
  checked: boolean;
}

export interface ServerTodoItemType extends TodoItemType {
  authorId: string;
}

export const isRawToDo = (value: unknown): value is RawTodoItemType => {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    return false;
  const v = value as Record<string, unknown>;
  return typeof v.text === "string" && v.text.trim() !== "";
};

export const isToDoItem = (value: unknown): value is TodoItemType => {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    return false;

  const v = value as Record<string, unknown>;

  return (
    typeof v.text === "string" &&
    v.text.trim() !== "" &&
    typeof v.checked === "boolean" &&
    typeof v.id === "string"
  );
};
