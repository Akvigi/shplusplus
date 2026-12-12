import type { Router } from "express";
import authHandlers from "./handlers.ts";

export const setupAdminAuth = (router: Router) => {
  router.post("/admin/api/v1/login", authHandlers.login);
  router.post("/admin/api/v1/register", authHandlers.register);
};
export const setupAdminBookRouter = (router: Router) => {
  // router.post()
};
