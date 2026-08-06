const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const pool = require("../database");

//
// ===================================
// GET DASHBOARD STATISTICS
// ===================================
//

router.get("/", auth, async (req, res) => {

    try {

        const [

            players,

            kills,

            deaths,

            playtime,

            staff,

            announcements,

            products,

            voteSites,

            messages

        ] = await Promise.all([

            pool.query(`
                SELECT COUNT(*)::int AS total
                FROM players
            `),

            pool.query(`
                SELECT COALESCE(SUM(kills),0)::int AS total
                FROM players
            `),

            pool.query(`
                SELECT COALESCE(SUM(deaths),0)::int AS total
                FROM players
            `),

            pool.query(`
                SELECT COALESCE(SUM(playtime),0)::int AS total
                FROM players
            `),

            pool.query(`
                SELECT COUNT(*)::int AS total
                FROM staff
            `),

            pool.query(`
                SELECT COUNT(*)::int AS total
                FROM announcements
            `),

            pool.query(`
                SELECT COUNT(*)::int AS total
                FROM products
            `),

            pool.query(`
                SELECT COUNT(*)::int AS total
                FROM vote_sites
            `),

            pool.query(`
                SELECT COUNT(*)::int AS total
                FROM messages
            `)

        ]);

        res.status(200).json({

            totalPlayers: players.rows[0].total,

            totalKills: kills.rows[0].total,

            totalDeaths: deaths.rows[0].total,

            totalPlaytime: playtime.rows[0].total,

            totalStaff: staff.rows[0].total,

            totalAnnouncements: announcements.rows[0].total,

            totalProducts: products.rows[0].total,

            totalVoteSites: voteSites.rows[0].total,

            totalMessages: messages.rows[0].total

        });

    }

    catch (err) {

        console.error("Dashboard Error:", err);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

});

module.exports = router;