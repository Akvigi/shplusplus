import { type Router } from "express";
import { isAuthUser } from "./type.ts";
import { checkLoginData, saveUser } from "./db.ts";

export const setupAuthRouting = (router: Router) => {
  router.post("/api/v1/register", (req, res) => {
    const body = req.body;
    if (isAuthUser(body)) {
      return res.send({ ok: saveUser(body).ok });
    }

    res.status(400).send({ error: "Invalid data" });
  });
  router.post("/api/v1/login", (req, res) => {
    const body = req.body;
    if (isAuthUser(body)) {
      const { ok, id } = checkLoginData(body);
      if (ok && id) {
        req.session.userId = id;
        return res.send({ ok });
      } else {
        return res.send({ error: "not found" });
      }
    }

    res.status(400).send({ error: "Invalid data" });
  });
  router.post("/api/v1/logout", (req, res) => {
    if (req.session.userId) {
      req.session.userId = undefined;
    }
    res.send({ ok: true });
  });
};
