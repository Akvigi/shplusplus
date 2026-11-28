import express from "express";
import { deleteToDoByID, saveToDo, updateToDo } from "./db.ts";
import type { RawTodoItemType, TodoItemType } from "./type.ts";
import { Todos } from "./data.ts";

const SERVER_PORT = 3005;

const app = express();
const router = express.Router();

router.use("/api", express.json());

router.get("/api/v1/items", (_req, res) => {
  res.send({ items: Todos });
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

  if (body satisfies RawTodoItemType) {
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

  if (body satisfies TodoItemType) {
    res.send(updateToDo(body));
  } else {
    res.status(400).send({
      error: true,
      message: "Invalid data",
    });
  }
});

router.use(express.static("public"));
app.use("/", router);

app.listen(SERVER_PORT, () => {
  console.log(`Server listening on port ${SERVER_PORT}`);
});
