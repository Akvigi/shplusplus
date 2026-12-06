import type { Request, Response } from "express";
import { isRawToDo, isToDoItem } from "./type.ts";
import { deleteToDoByID, getTodoItems, saveToDo, updateToDo } from "./db.ts";

const TodoHandlers = {
  getItems: async (req: Request, res: Response) => {
    if (!req.session.userId) {
      return res.status(403).send({ error: "forbidden" });
    }
    res.send({ items: await getTodoItems(req.session.userId) });
  },
  editItem: async (req: Request, res: Response) => {
    const body = req.body;

    if (!isToDoItem(body) || !req.session.userId) {
      return res.status(400).send({
        error: true,
        message: "Invalid data",
      });
    }

    res.send(await updateToDo(body, req.session.userId));
  },
  addItem: async (req: Request, res: Response) => {
    const body = req.body;

    if (!isRawToDo(body) || !req.session.userId) {
      return res.status(400).send({
        error: true,
        message: "Invalid data",
      });
    }

    const id = await saveToDo(body, req.session.userId);
    res.send({ id });
  },
  deleteItem: async (req: Request, res: Response) => {
    const id = Number(req.body.id);
    if (isNaN(id) || !req.session.userId) {
      return res.status(400).send({
        error: true,
        message: "Not found",
      });
    }

    await deleteToDoByID(id, req.session.userId);
    res.send({ ok: true });
  },
};

export default TodoHandlers;
