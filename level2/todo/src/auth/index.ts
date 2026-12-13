import express from "express";
import AuthHandlers from "./handlers.ts";

export const setupAuthRouting = () => {
  const router = express.Router();
  router
    .post("/api/v1/register", AuthHandlers.register)
    .post("/api/v1/login", AuthHandlers.login)
    .post("/api/v1/logout", AuthHandlers.logout);
  return router;
};
