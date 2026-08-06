const pool = require("../database");

const Staff = {
    async create(username, password, role = "staff") {
        const result = await pool.query(
            `INSERT INTO staff (username, password, role)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [username, password, role]
        );
        return result.rows[0];
    },

    async findByUsername(username) {
        const result = await pool.query(
            "SELECT * FROM staff WHERE username = $1",
            [username]
        );
        return result.rows[0];
    },

    async findById(id) {
        const result = await pool.query(
            "SELECT * FROM staff WHERE id = $1",
            [id]
        );
        return result.rows[0];
    },

    async getAll() {
        const result = await pool.query(
            "SELECT * FROM staff ORDER BY created_at DESC"
        );
        return result.rows;
    }
};

module.exports = Staff;