import "dotenv/config"
import connectDB from "./db/index.js";
import { app } from "./app.js";
import mongoose from "mongoose";
import { startKeepAlive, stopKeepAlive } from "./utils/keepAlive.js";

let server;
let shuttingDown = false;

const shutdown = () => {
    if (shuttingDown) return;
    shuttingDown = true;
    stopKeepAlive();

    const forceExitTimer = setTimeout(() => {
        console.error("Graceful shutdown timed out");
        process.exit(1);
    }, 10000);

    server.close(async (error) => {
        if (error) {
            clearTimeout(forceExitTimer);
            console.error("HTTP server shutdown failed");
            process.exit(1);
            return;
        }

        try {
            await mongoose.disconnect();
            clearTimeout(forceExitTimer);
            process.exit(0);
        } catch {
            clearTimeout(forceExitTimer);
            console.error("MongoDB shutdown failed");
            process.exit(1);
        }
    })
};

connectDB()
    .then(() => {
        startKeepAlive();
        const port = process.env.PORT || 8000;
        server = app.listen(port, () => {
            console.log(`Server is running at port :${port}`);
        });
        process.on("SIGTERM", shutdown);
        process.on("SIGINT", shutdown);
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error);
        process.exit(1);
    });






/*
import express from "express"
const app = express()

const connectDB = ( async (mongoURL) => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
        app.on("error" ,(error) => {
            console.log("ERROR: ", error);
            throw error
        })

        app.listen(process.env.PORT, () => {
            console.log(`App is listening on port ${process.env.PORT}`);  
        })
    } catch (error) {
        console.log("Error while connecting to DB ", error);
        throw err;
    }
})()
*/