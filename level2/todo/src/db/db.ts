import { MongoClient } from "mongodb";

export const dataBaseClient = new MongoClient(
  process.env.MONGODB_URI as string,
);

export async function connectToMongoDB() {
  try {
    await dataBaseClient.connect();
    console.log("You successfully connected to MongoDB!");
    return dataBaseClient;
  } catch (err) {
    console.dir(err);
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await dataBaseClient.close();
}
