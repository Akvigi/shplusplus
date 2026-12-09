import { todoCollection, userCollection } from "./collections.ts";

export const createDBIndexing = async () => {
  await todoCollection.createIndex({ id: 1 }, { unique: true }, {});
  await userCollection.createIndex({ id: 1 }, { unique: true }, {});
};
