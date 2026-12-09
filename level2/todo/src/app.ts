import "./global.ts";
import express from "express";
import session from "express-session";
import sessionFileStore from "session-file-store";
import { setupTodoRouting } from "./todo/index.ts";
import { setupAuthRouting } from "./auth/index.ts";
import { middlewareAuthCheck } from "./auth/helpers.ts";
import { errorMiddleware } from "./helpers/error.ts";
import { connectToMongoDB, disconnectFromMongoDB } from "./db/db.ts";
import { createDBIndexing } from "./db/indexing.ts";

const SERVER_PORT = Number(process.env.SERVER_PORT);

const FileStore = sessionFileStore(session);

const app = express();
const router = express.Router();

app.use(
  session({
    store: new FileStore({}),
    secret: process.env.SESSION_SECRET as string,
    resave: true,
    saveUninitialized: true,
  }),
);

router.use("/api", express.json());
router.use("/api/v1/items", middlewareAuthCheck);
setupAuthRouting(router);
setupTodoRouting(router);

router.use("/api", errorMiddleware);

router.use(express.static("public"));
app.use("/", router);

await connectToMongoDB();
await createDBIndexing();

const server = app.listen(SERVER_PORT, async () => {
  console.log(`Server listening on port ${SERVER_PORT}`);
});

let isClosing = false;

const cleanUp = () => {
  if (!isClosing) {
    isClosing = true;
    server.close(async () => {
      console.log("server closed");
      await disconnectFromMongoDB();
      console.log("mongo db disconnected");
    });
  }
};

process.on("SIGINT", cleanUp);
process.on("SIGTERM", cleanUp);
