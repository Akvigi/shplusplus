import express from "express";
import TodoHandlers from "./handlers.ts";

export const setupTodoRouting = () => {
  const todoRouter = express.Router();

  todoRouter
    .get("/api/v1/items", TodoHandlers.getItems)
    .delete("/api/v1/items", TodoHandlers.deleteItem)
    .post("/api/v1/items", TodoHandlers.addItem)
    .put("/api/v1/items", TodoHandlers.editItem);

  return todoRouter;
};
