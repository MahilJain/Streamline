import mongoose from "mongoose";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const healthcheck = asyncHandler(async (req, res) => {
    return res
        .status(200)
        .json(new ApiResponse(200, null, "OK - Server is healthy 🚀"));
});

const liveness = (req, res) => {
    return res.status(200).json({
        status: "ok",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
    });
};

const databaseReadiness = asyncHandler(async (req, res) => {
    if (mongoose.connection.readyState !== 1 || !mongoose.connection.db) {
        return res.status(503).json({ status: "error", db: "disconnected" });
    }

    const startedAt = Date.now();
    let timeoutId;
    try {
        await Promise.race([
            mongoose.connection.db.admin().ping(),
            new Promise((_, reject) => {
                timeoutId = setTimeout(() => reject(new Error("Database ping timed out")), 5000);
            }),
        ]);
        return res.status(200).json({
            status: "ok",
            db: "connected",
            latencyMs: Date.now() - startedAt,
        });
    } catch {
        return res.status(503).json({ status: "error", db: "disconnected" });
    } finally {
        clearTimeout(timeoutId);
    }
});

export {
    healthcheck,
    liveness,
    databaseReadiness,
};