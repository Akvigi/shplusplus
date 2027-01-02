import type { Request, Response } from "express";
import { queryAuthors } from "../library/author/db.ts";
import { render, renderPage } from "../../views/render.ts";

const adminHandlers = {
  getAdminDashboard: async (req: Request, res: Response) => {
    const authors = await queryAuthors(),
      authorOptions = authors
        .map(({ name }) =>
          render('<option value="{{name}}"></option>', { name }),
        )
        .join("");

    res.send(await renderPage("admin", "Админка", { authorOptions }));
  },
};

export default adminHandlers;
