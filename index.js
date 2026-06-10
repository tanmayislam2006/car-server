import { app } from "./app.js";
import { closeDB, connectDB } from "./config/db.js";

const port = process.env.PORT || 5000;

async function run() {
    try {
        await connectDB();
        app.listen(port, () => {
            console.log(`Server running on port http://localhost:${port}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}

run();
