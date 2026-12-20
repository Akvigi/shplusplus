import express from "express";
import {
  setupAdminBookRouter,
  setupBookRouter,
} from "./feature/book/routes.ts";
import { setupAdminAuth } from "./feature/admin/routes.ts";
import { getConfig } from "./config.ts";
import { setupServerCleanUp } from "./feature/app/cleanUp.ts";
import { errorMiddleware } from "./feature/app/error.ts";
import dataBase from "./db/index.ts";

const main = async () => {
  const app = express(),
    router = express.Router();

  router
    .use("/admin/api", express.json())
    .use("/api", express.json())
    .use(setupAdminBookRouter())
    .use(setupBookRouter())
    .use(setupAdminAuth())
    .use("/api", errorMiddleware)
    .use(express.static("public"));

  app.use("/", router);

  setupServerCleanUp(
    app.listen(Number(getConfig().serverPort), async () => {
      console.log(`Server listening on port ${getConfig().serverPort}`);
      console.log(await dataBase.query("SELECT 1"));
    }),
  );
};

await main();
