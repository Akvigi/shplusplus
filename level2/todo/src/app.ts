import "./global.ts";
import express from "express";
import session from "express-session";
import mongoStore from "connect-mongo";
import { setupTodoRouting } from "./todo/index.ts";
import { setupAuthRouting } from "./auth/index.ts";
import { middlewareAuthCheck } from "./auth/helpers.ts";
import { errorMiddleware } from "./helpers/error.ts";
import { connectToMongoDB } from "./db/db.ts";
import { createDBIndexing } from "./db/indexing.ts";
import { setupServerCleanUp } from "./helpers/serverCleanUp.ts";
import { getConfig } from "./config.ts";

const main = async () => {
  await connectToMongoDB();
  await createDBIndexing();

  const app = express(),
    router = express.Router();

  app.use(
    session({
      store: mongoStore.create({
        mongoUrl: getConfig().mongoUri,
      }),
      secret: getConfig().sessionSecret,
      resave: false,
      saveUninitialized: false,
    }),
  );

  router
    .use("/api", express.json())
    .use("/api/v1/items", middlewareAuthCheck)
    .use(setupTodoRouting())
    .use(setupAuthRouting())
    .use("/api", errorMiddleware)
    .use(express.static("public"));

  app.use("/", router);

  const server = app.listen(Number(getConfig().serverPort), () => {
    console.log(`Server listening on port ${getConfig().serverPort}`);
  });

  setupServerCleanUp(server);
};

main();
