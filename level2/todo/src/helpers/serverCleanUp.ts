import type { Server } from "node:http";
import { disconnectFromMongoDB } from "../db/db.ts";

export const setupServerCleanUp = (server: Server) => {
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
};
