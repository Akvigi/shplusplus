import type { Request, Response } from "express";
import { queryBook, queryBooks } from "./db.ts";
import { getBookSearchQuery } from "./type.ts";
import { ServerError } from "../../shared/error.type.ts";
import { z } from "zod";

const bookHandlers = {
  getBooks: async (req: Request, res: Response) => {
    const query = getBookSearchQuery(req.query);

    res.send({ res: await queryBooks(query) });
  },
  getBook: async (req: Request, res: Response) => {
    const id = z.uuid().safeParse(req.params.id);

    if (!id.success) {
      throw new ServerError(400, "Invalid book id");
    }

    res.send({ res: await queryBook(id.data) });
  },
  addBook: async (req: Request, res: Response) => {
    const body = req.body;
  },
  updateStatsBook: async () => {},
};

export default bookHandlers;
