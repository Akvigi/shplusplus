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
      const { ok, id } = await checkLoginData(body);
      if (ok && id) {
        req.session.userId = id;
        return res.send({ ok });
      } else {
        return res.status(404).send({ error: "not found" });
      }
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
