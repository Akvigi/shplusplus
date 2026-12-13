import { isAuthUser } from "./type.ts";
import { checkLoginData, saveUser } from "./db.ts";
import type { Request, Response } from "express";

const AuthHandlers = {
  register: async (req: Request, res: Response) => {
    const body = req.body;
    if (isAuthUser(body)) {
      return res.send({ ok: (await saveUser(body)).ok });
    }

    res.status(400).send({ error: "Invalid data" });
  },
  login: async (req: Request, res: Response) => {
    const body = req.body;
    if (isAuthUser(body)) {
      const resAuth = await checkLoginData(body);
      if (resAuth.ok) {
        req.session.userId = resAuth.id;

        return res.send({ ok: true });
      }

      return res.status(404).send({ error: "not found" });
    }

    res.status(400).send({ error: "Invalid data" });
  },
  logout: (req: Request, res: Response) => {
    if (req.session.userId) {
      req.session.userId = undefined;
    }
    res.send({ ok: true });
  },
};

export default AuthHandlers;
