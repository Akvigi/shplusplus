import type { Request, Response } from "express";
import { renderPage } from "../../views/render.ts";

const adminHandlers = {
  getAdminDashboard: async (req: Request, res: Response) => {
    res.send(await renderPage("admin", "Админка"));
  },
};

export default adminHandlers;
