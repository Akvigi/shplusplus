import express from "express";
import {
  setupAdminBookRouter,
  setupBookRouter,
} from "./feature/book/routes.ts";
import { setupAdminAuth } from "./feature/admin/routes.ts";
import { setupServerCleanUp } from "./app/cleanUp.ts";
import { errorMiddleware } from "./middleware/errorMiddleware.ts";
import dataBase from "./db/index.ts";
import config from "./config.ts";

const main = async () => {
  const app = express(),
    router = express.Router();

  router
    .use(["/api", "/admin/api"], express.json())
    .use(setupAdminBookRouter())
    .use(setupBookRouter())
    .use(setupAdminAuth())
    .use(["/api", "/admin/api"], errorMiddleware)
    .use(express.static("public"));

  app.use("/", router);

  setupServerCleanUp(
    app.listen(config.serverPort, async () => {
      console.log(`Server listening on port ${config.serverPort}`);
      console.log(await dataBase.query("SELECT 1"));
    }),
  );
};

await main();
