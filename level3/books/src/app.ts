import express from "express";
import {
  setupAdminBookRouter,
  setupBookRouter,
} from "./feature/library/book/routes.ts";
import { setupServerCleanUp } from "./app/cleanUp.ts";
import { errorMiddleware } from "./app/middleware/errorMiddleware.ts";
import config from "./config.ts";
import { adminAuthMiddleware } from "./feature/admin/middleware.ts";
import { setupAdminRouter } from "./feature/admin/routes.ts";

const main = async () => {
  const app = express(),
    router = express.Router();

  router
    .use(["/api", "/admin/api"], express.json())
    .use(setupAdminBookRouter())
    .use(setupAdminRouter())
    .use(setupBookRouter())
    .use(["/"], errorMiddleware)
    .use(["/admin"], adminAuthMiddleware)
    .use(express.static("public"));

  app.use("/", router);

  setupServerCleanUp(
    app.listen(config.serverPort, async () => {
      console.log(`Server listening on port ${config.serverPort}`);
    }),
  );
};

await main();
