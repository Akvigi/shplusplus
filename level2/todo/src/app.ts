import express from "express";
import session from "express-session";
import sessionFileStore from "session-file-store";
import { setupTodoRouting } from "./todo/index.ts";
import { setupAuthRouting } from "./auth/index.ts";
import { middlewareAuthCheck } from "./auth/helpers.ts";
import { setupGlobalV2Routing } from "./globalRouting.ts";
import { errorMiddleware } from "./helpers/error.ts";

const SERVER_PORT = 3005;

const FileStore = sessionFileStore(session);

const app = express();
const router = express.Router();

app.use(
  session({
    store: new FileStore({}),
    secret: "secretus",
    resave: true,
    saveUninitialized: true,
  }),
);

router.use("/api", express.json());
router.use("/api/v1/items", middlewareAuthCheck);

setupAuthRouting(router);
setupTodoRouting(router);
setupGlobalV2Routing(router);

router.use("/api", errorMiddleware);

router.use(express.static("public"));
app.use("/", router);

app.listen(SERVER_PORT, () => {
  console.log(`Server listening on port ${SERVER_PORT}`);
});
