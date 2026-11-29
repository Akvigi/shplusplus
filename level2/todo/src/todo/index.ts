import { type Router } from "express";
import { deleteToDoByID, getTodoItems, saveToDo, updateToDo } from "./db.ts";
import { isRawToDo, isToDoItem } from "./type.ts";

export const setupTodoRouting = (router: Router) => {
  router.get("/api/v1/items", (_req, res) => {
    res.send({ items: getTodoItems() });
  });
  router.delete("/api/v1/items", (req, res) => {
    const id = Number(req.body.id);
    if (!isNaN(id)) {
      deleteToDoByID(id);
      res.send({ ok: true });
    } else {
      res.status(404).send({
        error: true,
        message: "Not found",
      });
    }
  });

  router.post("/api/v1/items", (req, res) => {
    const body = req.body;

    if (isRawToDo(body)) {
      const id = saveToDo(body);
      res.send({ id });
    } else {
      res.status(400).send({
        error: true,
        message: "Invalid data",
      });
    }
  });

  router.put("/api/v1/items", (req, res) => {
    const body = req.body;

    if (isToDoItem(body)) {
      res.send(updateToDo(body));
    } else {
      res.status(400).send({
        error: true,
        message: "Invalid data",
      });
    }
  });
};
