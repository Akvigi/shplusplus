import { type Router } from "express";
import { deleteToDoByID, getTodoItems, saveToDo, updateToDo } from "./db.ts";
import { isRawToDo, isToDoItem } from "./type.ts";

export const setupTodoRouting = (router: Router) => {
  router.get("/api/v1/items", (req, res) => {
    if (req.session.userId)
      res.send({ items: getTodoItems(req.session.userId) });
    else {
      res.send({ items: [] });
    }
  });
  router.delete("/api/v1/items", (req, res) => {
    const id = Number(req.body.id);
    if (!isNaN(id) && req.session.userId) {
      deleteToDoByID(id, req.session.userId);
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

    if (isRawToDo(body) && req.session.userId) {
      const id = saveToDo(body, req.session.userId);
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

    if (isToDoItem(body) && req.session.userId) {
      res.send(updateToDo(body, req.session.userId));
    } else {
      res.status(400).send({
        error: true,
        message: "Invalid data",
      });
    }
  });
};
