import { type Router } from "express";
import AuthHandlers from "./handlers.ts";

export const setupAuthRouting = (router: Router) => {
  router.post("/api/v1/register", AuthHandlers.register);
  router.post("/api/v1/login", AuthHandlers.login);
  router.post("/api/v1/logout", AuthHandlers.logout);
};
