import type { Request, Response } from "express";
import type { BookSearch } from "./type.ts";

const bookHandlers = {
  getBooks: async (req: Request, res: Response) => {
    if (!("offset" in req.query)) {
      return;
    }
    const query = req.query as unknown as BookSearch;
    res.send({ res: query });
  },
  getBook: async (req: Request, res: Response) => {
    const id = req.params.id;
    if (typeof id !== "string") {
      return;
    }

    res.send({ res: id });
  },
  addBook: async (req: Request, res: Response) => {
    const body = req.body;
  },
  updateBook: async () => {},
  updateStatsBook: async () => {},
};

export default bookHandlers;
