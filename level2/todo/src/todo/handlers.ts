import type { Request, Response } from "express";
import { isRawToDo, isToDoItem } from "./type.ts";
import { deleteToDoByID, getTodoItems, saveToDo, updateToDo } from "./db.ts";

const TodoHandlers = {
  getItems: (req: Request, res: Response) => {
    if (req.session.userId)
      res.send({ items: getTodoItems(req.session.userId) });
    else {
      res.send({ items: [] });
    }
  },
  editItem: (req: Request, res: Response) => {
    const body = req.body;

    if (isToDoItem(body) && req.session.userId) {
      res.send(updateToDo(body, req.session.userId));
    } else {
      res.status(400).send({
        error: true,
        message: "Invalid data",
      });
    }
  },
  addItem: (req: Request, res: Response) => {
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
  },
  deleteItem: (req: Request, res: Response) => {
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
  },
};

export default TodoHandlers;
