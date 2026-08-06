const pool = require("../database");

const Player = {
    async create(username) {
        const result = await pool.query(
            `INSERT INTO players (username)
             VALUES ($1)
             RETURNING *`,
            [username]
        );

        return result.rows[0];
    },

    async findByUsername(username) {
        const result = await pool.query(
            "SELECT * FROM players WHERE username = $1",
            [username]
        );

        return result.rows[0];
    },

    async getAll() {
        const result = await pool.query(
            "SELECT * FROM players ORDER BY kills DESC"
        );

        return result.rows;
    },

    async updateStats(username, kills, playtime, rank) {
        const result = await pool.query(
            `UPDATE players
             SET kills = $2,
                 playtime = $3,
                 rank = $4,
                 updated_at = CURRENT_TIMESTAMP
             WHERE username = $1
             RETURNING *`,
            [username, kills, playtime, rank]
        );

        return result.rows[0];
    },

    async delete(username) {
        await pool.query(
            "DELETE FROM players WHERE username = $1",
            [username]
        );
    }
};

module.exports = Player;