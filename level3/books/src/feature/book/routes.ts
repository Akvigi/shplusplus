import type { Router } from "express";
import bookHandlers from "./handlers.ts";

export const setupBookRouter = (router: Router) => {
  router.get("/api/v1/books", bookHandlers.getBooks);
  router.get("/api/v1/books/:id", bookHandlers.getBook);
  router.patch("/api/v1/books/:id", bookHandlers.updateStatsBook);
};
export const setupAdminBookRouter = (router: Router) => {
  router.post("/api/v1/books", bookHandlers.addBook);
  router.put("/api/v1/books/:id", bookHandlers.updateBook);
  // router.post()
};
