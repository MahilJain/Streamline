import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
    const mongoUrl = process.env.MONGODB_URL?.trim()
    if (!mongoUrl) {
        throw new Error("MONGODB_URL must be configured")
    }

    // Keep Atlas free-tier pools small and fail startup promptly if no server is selectable.
    const connectionInstance = await mongoose.connect(mongoUrl, {
        dbName: DB_NAME,
        serverSelectionTimeoutMS: 10000,
        maxPoolSize: 5,
    })
    console.log(`\n MongoDB connected: ${connectionInstance.connection.host}`);
}

export default connectDB