require("dotenv").config();

const bcrypt = require("bcryptjs");
const pool = require("./database");

(async () => {
    try {
        const hash = await bcrypt.hash("admin123", 10);

        await pool.query(
            `INSERT INTO staff (username, password, role)
             VALUES ($1, $2, $3)`,
            ["admin", hash, "admin"]
        );

        console.log("✅ Admin created");
    } catch (err) {
        console.error(err);
    } finally {
        process.exit();
    }
})();