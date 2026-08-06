require("dotenv").config();

const express = require("express");
const cors = require("cors");
const pool = require("./database");
const app = express();
const settingsRoutes = require("./routes/settings");

app.use(cors());
app.use(express.json());

// Test PostgreSQL connection
(async () => {
    try {
        await pool.query("SELECT NOW()");
        console.log("✅ Connected to Neon PostgreSQL");
    } catch (err) {
        console.error("❌ Database connection failed:");
        console.error(err);
    }
})();

// Routes
app.use("/api/dashboard", require("./routes/dashboard"));
app.use("/api/players", require("./routes/players"));
app.use("/api/staff", require("./routes/staff"));
app.use("/api/announcements", require("./routes/announcements"));
app.use("/api/store", require("./routes/store"));
app.use("/api/messages", require("./routes/messages"));
app.use("/api/vote", require("./routes/vote"));
app.use("/api/settings", require("./routes/settings"));
app.use("/api/products", require("./routes/products"));

// Home route
app.get("/", (req, res) => {
    res.send("🚀 Strive SMP Backend is running!");
});

// Start server
const PORT = process.env.PORT || 3000;

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});