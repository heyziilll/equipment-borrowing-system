require("dotenv").config();
const app = require("./app");
const db = require("./config/db");

const port = Number(process.env.PORT || 3000);
const invalidSettings = [];

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    invalidSettings.push("JWT_SECRET (must contain at least 32 characters)");
}
if (process.env.NODE_ENV === "production") {
    const requiredProductionSettings = ["SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD", "MAIL_FROM"];
    invalidSettings.push(...requiredProductionSettings.filter((key) => !process.env[key]));
}

if (invalidSettings.length) {
    console.error(`Missing or invalid configuration: ${invalidSettings.join(", ")}`);
    process.exitCode = 1;
} else {
    db.query("SELECT 1")
        .then(() => app.listen(port, () => {
            require("./server/services/scheduler").startScheduler();
            console.log(`EBS API listening on port ${port}`);
        }))
        .catch((error) => {
            console.error("Database connection failed:", error.message);
            process.exitCode = 1;
        });
}