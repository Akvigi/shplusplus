import { Router } from "express";
import bookHandlers from "./handlers.ts";

export const setupBookRouter = () => {
  const router = Router();
  router
    .get("/api/v1/books", bookHandlers.getBooks)
    .get("/api/v1/books/:id", bookHandlers.getBook)
    .patch("/api/v1/books/:id", bookHandlers.updateStatsBook);
  return router;
};
export const setupAdminBookRouter = () => {
  const router = Router();
  router
    .post("/api/v1/books", bookHandlers.addBook)
    .put("/api/v1/books/:id", bookHandlers.updateBook);
  return router;
};
