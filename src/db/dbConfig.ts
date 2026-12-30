import mongoose from "mongoose";

declare global {
  var mongooseConnectionPromise: Promise<typeof mongoose> | undefined;
}

const connection = mongoose.connection;

export async function connect() {
  if (connection.readyState === 1) return;

  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI is not configured");

  if (!globalThis.mongooseConnectionPromise) {
    connection.once("connected", () => {
      console.log("Connected to MongoDB successfully!");
    });
    connection.once("error", (err) => {
      console.error("MongoDB connection error:", err);
    });

    globalThis.mongooseConnectionPromise = mongoose.connect(uri);
  }

  try {
    await globalThis.mongooseConnectionPromise;
  } catch (error) {
    globalThis.mongooseConnectionPromise = undefined;
    console.error("Something went wrong while connecting to MongoDB:", error);
    throw error;
  }
}
