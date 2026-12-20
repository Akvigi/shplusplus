import type { Server } from "node:http";
import dataBase from "../../db/index.ts";

export const setupServerCleanUp = (server: Server) => {
  let isClosing = false;

  const cleanUp = () => {
    if (!isClosing) {
      isClosing = true;
      server.close(async () => {
        console.log("server closed");
        await dataBase.end();
        console.log(" db disconnected");
      });
    }
  };

  process.on("SIGINT", cleanUp);
  process.on("SIGTERM", cleanUp);
};
