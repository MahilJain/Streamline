import mongoose from "mongoose";

let intervalId = null;
let pingInProgress = false;

const pingDatabase = async () => {
    if (mongoose.connection.readyState !== 1 || pingInProgress) return;

    pingInProgress = true;
    try {
        await mongoose.connection.db.admin().ping();
    } catch {
        console.error("MongoDB keep-alive ping failed");
    } finally {
        pingInProgress = false;
    }
};

const startKeepAlive = () => {
    if (process.env.KEEP_ALIVE_ENABLED !== "true" || intervalId) return;

    const configuredMinutes = Number(process.env.KEEP_ALIVE_INTERVAL_MINUTES || 10);
    const intervalMinutes = Number.isFinite(configuredMinutes)
        ? Math.max(5, configuredMinutes)
        : 10;

    intervalId = setInterval(pingDatabase, intervalMinutes * 60 * 1000);
    intervalId.unref();
};

const stopKeepAlive = () => {
    if (!intervalId) return;
    clearInterval(intervalId);
    intervalId = null;
};

export { startKeepAlive, stopKeepAlive };
