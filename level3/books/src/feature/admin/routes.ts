import { Router } from "express";
import adminHandlers from "./handlers.ts";

export const setupAdminRouter = () => {
  const router = Router();
  router.get("/admin", adminHandlers.getAdminDashboard);

  return router;
};
