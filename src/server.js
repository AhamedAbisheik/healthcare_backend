const path = require("path");

require("dotenv").config({
    path: path.resolve(__dirname, "../.env")
});

const app = require("./app");
const connectDatabase = require("./config/database");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        console.log("MONGO_URI loaded:", Boolean(process.env.MONGO_URI));
        console.log("Connecting to MongoDB...");

        await connectDatabase();

        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Healthcare server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();