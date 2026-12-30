import mongoose from "mongoose";

let connectionPromise: Promise<typeof mongoose> | null = null;
const connection = mongoose.connection;

export async function connect() {
  if (connection.readyState === 1) return;

  if (!connectionPromise) {
    connection.once("connected", () => {
      console.log("Connected to MongoDB successfully!");
    });
    connection.once("error", (err) => {
      console.error("MongoDB connection error:", err);
    });

    connectionPromise = mongoose.connect(process.env.MONGO_URI!);
  }

  try {
    await connectionPromise;
  } catch (error) {
    connectionPromise = null;
    console.error("Something went wrong while connecting to MongoDB\n" + error);
    throw error;
  }
}
