require("dotenv").config();

const path = require("node:path");
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const api = require("./server/routes/api");
const { errorHandler } = require("./server/middleware/errors");

const app = express();
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
const demoMode = process.env.EBS_DEMO_MODE === "true";
const allowedOrigins = (process.env.CLIENT_ORIGIN || process.env.RENDER_EXTERNAL_URL || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim());

app.disable("x-powered-by");
if (demoMode) {
    app.use((_req, res, next) => {
        res.setHeader("X-Robots-Tag", "noindex, nofollow");
        next();
    });
}
app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    contentSecurityPolicy: { directives: { "style-src-attr": ["'unsafe-inline'"] } }
}));
app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error("Origin is not allowed by CORS."));
    },
    credentials: true
}));
app.use(express.json({ limit: "8mb" }));
app.use(express.urlencoded({ extended: false, limit: "1mb" }));
app.use(cookieParser());
app.use("/api/auth", rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: "draft-8",
    legacyHeaders: false
}));

app.get("/health", async (req, res, next) => {
    try {
        const db = require("./config/db");
        const [admins] = await db.execute(
            `SELECT u.id
             FROM users u JOIN roles r ON r.id = u.role_id
             WHERE r.name = 'administrator'
             LIMIT 1`
        );
        const checks = {
            database: "connected",
            authenticationConfig: process.env.JWT_SECRET?.length >= 32 ? "ready" : "invalid",
            adminAccount: admins.length ? "present" : "missing"
        };
        const ready = checks.authenticationConfig === "ready" && checks.adminAccount === "present";
        res.status(ready ? 200 : 503).json({
            application: "Equipment Borrowing System",
            status: ready ? "ready" : "needs-setup",
            checks
        });
    } catch (error) {
        next(error);
    }
});

app.get("/technology", (_req, res) => {
    res.render("technology", {
        requiredTechnologies: [
            ["Node.js", "Runs the Express API and project scripts; the project targets Node.js 20 or newer."],
            ["Express.js", "Provides the REST API, the EJS-rendered requirements page, and production hosting for the built client."],
            ["HTML", "The client entry document is client/index.html; the requirements page is rendered as HTML from an EJS template."],
            ["CSS", "Application styles are in client/src/style.css; the EJS page uses client/public/technology.css."],
            ["JavaScript", "Used by the API, React client, EJS route, and build tooling."],
            ["Persistent data storage", "MySQL stores accounts, inventory, reservations, loans, notifications, and audit records."],
            ["Git", "Source control for the project."],
            ["GitHub", "The project repository is hosted on GitHub."]
        ],
        recommendedTechnologies: [
            ["EJS", "Used by Express to render this public technology requirements page; React continues to power the existing EBS workflows."],
            ["MySQL", "Used as the relational database through mysql2."],
            ["SQLite", "Not used; MySQL already provides persistent relational storage."],
            ["Express Session", "Not used; authentication uses signed JWTs in HttpOnly cookies instead."],
            ["bcrypt", "Used to hash and verify user passwords."],
            ["dotenv", "Loads local environment configuration from .env."],
            ["Bootstrap or another CSS framework", "Tailwind CSS is used for the React application; the small EJS page has standalone CSS."]
        ],
        supportingPackages: [
            ["EJS", "Renders the public technology requirements page on the Express server."],
            ["React, React DOM", "Interactive client interface for the borrowing workflows."],
            ["Vite, React and Tailwind Vite plugins, Tailwind CSS", "Client development, production builds, and styling."],
            ["React Router", "Client-side navigation."],
            ["mysql2", "MySQL connection pooling and database queries."],
            ["jsonwebtoken, cookie-parser", "Signed-token authentication and cookie parsing."],
            ["cors, helmet, express-rate-limit", "Cross-origin access, security headers, and authentication request limits."],
            ["multer", "Equipment and incident-photo uploads."],
            ["node-cron, nodemailer", "Overdue scheduling and email notifications."],
            ["pdfkit, qrcode, html5-qrcode", "PDF reports, QR generation, and browser QR scanning."],
            ["zod", "API request validation."],
            ["axios", "Client API requests."],
            ["lucide-react", "Interface icons."],
            ["nodemon", "Automatic API restarts during development."],
            ["vitest", "Client-side tests."]
        ]
    });
});

app.use("/api", api);

if (process.env.NODE_ENV === "production") {
    const clientDist = path.join(__dirname, "client", "dist");
    app.use(express.static(clientDist));
    app.get("/{*splat}", (req, res, next) => {
        if (req.path.startsWith("/api/")) return next();
        return res.sendFile(path.join(clientDist, "index.html"));
    });
}

app.use((req, res) => res.status(404).json({ error: "Route not found." }));
app.use(errorHandler);

if (require.main === module) {
    const port = Number(process.env.PORT || 3000);
    const invalidSettings = [];
    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
        invalidSettings.push("JWT_SECRET (must contain at least 32 characters)");
    }
    if (process.env.NODE_ENV === "production" && !demoMode) {
        const requiredProductionSettings = ["SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD", "MAIL_FROM"];
        invalidSettings.push(...requiredProductionSettings.filter((key) => !process.env[key]));
    }
    if (invalidSettings.length) {
        console.error(`Missing or invalid configuration: ${invalidSettings.join(", ")}`);
        process.exitCode = 1;
    } else {
        const db = require("./config/db");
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
}

module.exports = app;
