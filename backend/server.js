import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        console.log("Connecting to database...");

        await connectDB();

        console.log("Database connected. Starting server...");

        app.listen(PORT, "127.0.0.1", () => {
            console.log(`SERVER is running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();