const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const pool = require("../database");

console.log("Dashboard route loaded");

//
// PUBLIC DASHBOARD
//
router.get("/public", async (req, res) => {

    try {

        const [
            players,
            kills,
            deaths,
            playtime,
            staff
        ] = await Promise.all([

            pool.query("SELECT COUNT(*)::int AS total FROM players"),

            pool.query("SELECT COALESCE(SUM(kills),0)::int AS total FROM players"),

            pool.query("SELECT COALESCE(SUM(deaths),0)::int AS total FROM players"),

            pool.query("SELECT COALESCE(SUM(playtime),0)::int AS total FROM players"),

            pool.query("SELECT COUNT(*)::int AS total FROM staff")

        ]);

        res.json({

            totalPlayers: players.rows[0].total,
            totalKills: kills.rows[0].total,
            totalDeaths: deaths.rows[0].total,
            totalPlaytime: playtime.rows[0].total,
            totalStaff: staff.rows[0].total

        });

    }

    catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

//
// ADMIN DASHBOARD
//
router.get("/", auth, async (req, res) => {

    try {

        console.log("Dashboard endpoint hit");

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

            pool.query("SELECT COUNT(*)::int AS total FROM players"),

            pool.query("SELECT COALESCE(SUM(kills),0)::int AS total FROM players"),

            pool.query("SELECT COALESCE(SUM(deaths),0)::int AS total FROM players"),

            pool.query("SELECT COALESCE(SUM(playtime),0)::int AS total FROM players"),

            pool.query("SELECT COUNT(*)::int AS total FROM staff"),

            pool.query("SELECT COUNT(*)::int AS total FROM announcements"),

            pool.query("SELECT COUNT(*)::int AS total FROM products"),

            pool.query("SELECT COUNT(*)::int AS total FROM vote_sites"),

            pool.query("SELECT COUNT(*)::int AS total FROM messages")

        ]);

        res.json({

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

        console.error(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

module.exports = router;