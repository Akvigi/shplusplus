import type { Request, Response } from "express";
import { queryBook, queryBooks } from "./db.ts";
import { ServerError } from "../app/error.ts";
import { getBookSearchQuery } from "./type.ts";

const bookHandlers = {
  getBooks: async (req: Request, res: Response) => {
    const query = getBookSearchQuery(req.query);

    res.send({ res: await queryBooks(query) });
  },
  getBook: async (req: Request, res: Response) => {
    const id = req.params.id;

    if (typeof id !== "string" || !id) {
      throw new ServerError(400, "Invalid book id");
    }

    res.send({ res: await queryBook(id) });
  },
  addBook: async (req: Request, res: Response) => {
    const body = req.body;
  },
  updateBook: async () => {},
  updateStatsBook: async () => {},
};

export default bookHandlers;
