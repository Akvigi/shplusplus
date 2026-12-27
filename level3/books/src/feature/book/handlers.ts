import type { Request, Response } from "express";
import { queryBook, queryBooks, queryBookStatCounter } from "./db.ts";
import { getBookId, getBookSearchQuery } from "./type.ts";
import { renderPage } from "../../views/render.ts";
import { prepareBookForPage } from "./helper.ts";
import { ServerError } from "../../shared/error.type.ts";
import { queryAuthors } from "../author/db.ts";
import {
  renderBookFilterOptionAuthors,
  renderBookPagination,
  renderBookSearchCards,
} from "./view.ts";

const bookHandlers = {
  getBooks: async (req: Request, res: Response) => {
    const query = getBookSearchQuery(req.query),
      [booksResult, authorsData] = await Promise.all([
        queryBooks(query),
        queryAuthors(),
      ]),
      [books, { previous, next }, authors] = await Promise.all([
        renderBookSearchCards(booksResult.data),
        renderBookPagination(query, booksResult.hasNext),
        renderBookFilterOptionAuthors(authorsData, query.author),
      ]);

    res.send(
      await renderPage("books", `Библиотека`, {
        books,
        previous,
        next,
        authors,
      }),
    );
  },
  getBook: async (req: Request, res: Response) => {
    const data = await queryBook(getBookId(req));

    queryBookStatCounter(data.id, "views").catch(console.error);

    const page = await renderPage(
      "book",
      `${data.name}`,
      prepareBookForPage(data),
    );

    res.send(page);
  },
  addBook: async (req: Request, res: Response) => {
    const body = req.body;
  },
  updateBookClicks: async (req: Request, res: Response) => {
    const ok = await queryBookStatCounter(getBookId(req), "clicks");
    if (!ok) {
      throw new ServerError(404, `Book with id ${req.params.id} not found`);
    }
    res.send({ ok });
  },
};

export default bookHandlers;
