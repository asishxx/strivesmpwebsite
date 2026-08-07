require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const pool = require("./database");

const app = express();

// =========================
// SECURITY
// =========================

app.use(helmet());

app.use(cors({
    origin: [
        "https://boisterous-pie-2dc8b0.netlify.app",
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ],
    credentials: true
}));

app.use(express.json());

// Limit all API requests
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 300,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

app.use("/api", apiLimiter);

// =========================
// DATABASE TEST
// =========================

(async () => {
    try {
        await pool.query("SELECT NOW()");
        console.log("✅ Connected to Neon PostgreSQL");
    } catch (err) {
        console.error("❌ Database connection failed:");
        console.error(err);
    }
})();

// =========================
// ROUTES
// =========================

app.use("/api/dashboard", require("./routes/dashboard"));
app.use("/api/players", require("./routes/players"));
app.use("/api/staff", require("./routes/staff"));
app.use("/api/announcements", require("./routes/announcements"));
app.use("/api/store", require("./routes/store"));
app.use("/api/messages", require("./routes/messages"));
app.use("/api/vote", require("./routes/vote"));
app.use("/api/settings", require("./routes/settings"));
app.use("/api/products", require("./routes/products"));

// =========================
// HOME
// =========================

app.get("/", (req, res) => {
    res.send("🚀 Strive SMP Backend is running!");
});

// =========================
// 404
// =========================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// =========================
// SERVER
// =========================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});