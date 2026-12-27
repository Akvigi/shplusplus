import { Router } from "express";
import bookHandlers from "./handlers.ts";

export const setupBookRouter = () => {
  const router = Router();
  router
    .get("/", bookHandlers.getBooks)
    .get("/books/:id", bookHandlers.getBook)
    .post("/api/v1/books/:id/click", bookHandlers.updateBookClicks);
  return router;
};
export const setupAdminBookRouter = () => {
  const router = Router();
  router
    .get("/", bookHandlers.getBooks)
    .post("/api/v1/books", bookHandlers.addBook);
  return router;
};
