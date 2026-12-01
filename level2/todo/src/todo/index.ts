import { type Router } from "express";
import TodoHandlers from "./handlers.ts";

export const setupTodoRouting = (router: Router) => {
  router.get("/api/v1/items", TodoHandlers.getItems);
  router.delete("/api/v1/items", TodoHandlers.deleteItem);
  router.post("/api/v1/items", TodoHandlers.addItem);
  router.put("/api/v1/items", TodoHandlers.editItem);
};
