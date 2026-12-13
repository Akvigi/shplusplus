import { MongoClient } from "mongodb";
import { getConfig } from "../config.ts";

export const mongoClient = new MongoClient(getConfig().mongoUri);

export async function connectToMongoDB() {
  try {
    await mongoClient.connect();
    console.log("You successfully connected to MongoDB!");
    return mongoClient;
  } catch (err) {
    console.dir(err);
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await mongoClient.close();
}
