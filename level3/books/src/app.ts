import express from "express";
import {
  setupAdminBookRouter,
  setupBookRouter,
} from "./feature/book/routes.ts";
import { setupAdminAuth } from "./feature/admin/routes.ts";

process.loadEnvFile();

const SERVER_PORT = Number(process.env.SERVER_PORT);

const app = express();

const router = express.Router();

router.use("/admin/api", express.json());
router.use("/api", express.json());

setupAdminBookRouter(router);
setupBookRouter(router);
setupAdminAuth(router);

router.use(express.static("public"));

app.use("/", router);

const server = app.listen(SERVER_PORT, () => {
  console.log(`Server listening on port ${SERVER_PORT}`);
});

let isClosing = false;

const cleanUp = () => {
  if (!isClosing) {
    isClosing = true;
    server.close(async () => {
      console.log("server closed");
    });
  }
};

process.on("SIGINT", cleanUp);
process.on("SIGTERM", cleanUp);
