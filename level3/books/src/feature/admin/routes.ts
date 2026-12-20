import { Router } from "express";
import authHandlers from "./handlers.ts";

export const setupAdminAuth = () => {
  const router = Router();
  router
    .post("/admin/api/v1/login", authHandlers.login)
    .post("/admin/api/v1/register", authHandlers.register);
  return router;
};
export const setupAdminBookRouter = () => {
  const router = Router();
  // router.post()
  return router;
};
