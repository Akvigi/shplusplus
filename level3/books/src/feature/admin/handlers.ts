import type { Request, Response } from "express";

const authHandlers = {
  login: async (req: Request, res: Response) => {
    const query = req.body;
    res.send({ res: query });
  },
  register: async (req: Request, res: Response) => {
    const id = req.params.id;
    if (typeof id !== "string") {
      return;
    }

    res.send({ res: id });
  },
};

export default authHandlers;
