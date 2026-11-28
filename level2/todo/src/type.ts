export interface RawTodoItemType {
  text: string;
}

export interface TodoItemType extends RawTodoItemType {
  id: number;
  checked: boolean;
}
