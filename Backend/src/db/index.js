import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
    try {
        const mongoUrl = process.env.MONGODB_URL?.trim()
        if (!mongoUrl) {
            throw new Error("MONGODB_URL must be configured")
        }

        const connectionInstance = await mongoose.connect(mongoUrl, { dbName: DB_NAME })
        console.log(`\n MongoDB connected: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1)
    }
}

export default connectDB