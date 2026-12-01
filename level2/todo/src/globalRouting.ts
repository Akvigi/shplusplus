import type { Router } from "express";
import { authCheck } from "./auth/helpers.ts";
import AuthHandlers from "./auth/handlers.ts";
import TodoHandlers from "./todo/handlers.ts";

const CLOSED_ACTIONS = [
  "getItems",
  "deleteItem",
  "addItem",
  "editItem",
] as const;
const ALL_ACTIONS = [...CLOSED_ACTIONS, "login", "logout", "register"] as const;

type Action = (typeof ALL_ACTIONS)[number];

const isAction = (value: unknown): value is Action =>
  typeof value === "string" &&
  (ALL_ACTIONS as readonly string[]).includes(value);

export const setupGlobalV2Routing = (router: Router) => {
  router.use("/api/v2/router", (req, res, next) => {
    const action = req.query.action;

    if (typeof action !== "string" && !isAction(action)) {
      return res.status(400).send({ error: "invalid action" });
    }

    if (
      authCheck(req) &&
      (CLOSED_ACTIONS as readonly string[]).includes(action)
    ) {
      return res.status(403).send({ error: "forbidden" });
    }

    next();
  });
  router.post("/api/v2/router", (req, res) => {
    const action = req.query.action as Action;

    switch (action) {
      case "login":
        return AuthHandlers.login(req, res);
      case "logout":
        return AuthHandlers.logout(req, res);
      case "register":
        return AuthHandlers.register(req, res);
      case "addItem":
        return TodoHandlers.addItem(req, res);
      case "getItems":
        return TodoHandlers.getItems(req, res);
      case "editItem":
        return TodoHandlers.editItem(req, res);
      case "deleteItem":
        return TodoHandlers.deleteItem(req, res);
    }
  });
};
