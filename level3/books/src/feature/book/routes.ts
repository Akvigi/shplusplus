import { Router } from "express";
import bookHandlers from "./handlers.ts";

export const setupBookRouter = () => {
  const router = Router();
  router
    .get("/books", bookHandlers.getBooks)
    .get("/books/:id", bookHandlers.getBook)
    .post("/api/v1/books/:id/click", bookHandlers.updateBookClicks);
  return router;
};
export const setupAdminBookRouter = () => {
  const router = Router();
  router.post("/api/v1/books", bookHandlers.addBook);
  return router;
};
