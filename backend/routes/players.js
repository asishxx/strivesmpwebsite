const auth = require("../middleware/auth");
const express = require("express");
const router = express.Router();
const pool = require("../database");


// ===========================
// GET ALL PLAYERS
// ===========================
router.get("/", async (req, res) => {

    try {

        const result = await pool.query(
            "SELECT * FROM players ORDER BY id ASC"
        );

        res.json(result.rows);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});


// ===========================
// GET SINGLE PLAYER
// ===========================

router.get("/public", async (req, res) => {

    try {

        const result = await pool.query(
            `SELECT
                id,
                username,
                rank,
                kills,
                deaths,
                playtime
            FROM players
            ORDER BY kills DESC`
        );

        res.json(result.rows);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});
router.get("/:id", async (req, res) => {

    try {

        const result = await pool.query(

            "SELECT * FROM players WHERE id=$1",

            [req.params.id]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Player not found."
            });

        }

        res.json(result.rows[0]);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});


// ===========================
// CREATE PLAYER
// ===========================
router.post("/", auth, async (req, res) => {
    try {

        const {

            username,
            kills,
            deaths,
            playtime,
            rank

        } = req.body;

        const result = await pool.query(

            `INSERT INTO players
            (username,kills,deaths,playtime,rank)
            VALUES($1,$2,$3,$4,$5)
            RETURNING *`,

            [

                username,
                kills,
                deaths,
                playtime,
                rank

            ]

        );

        res.status(201).json(result.rows[0]);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});


// ===========================
// UPDATE PLAYER
// ===========================
router.put("/:id", auth, async (req, res) => {

    try {

        const {

            username,
            kills,
            deaths,
            playtime,
            rank,
            avatar,
            description,
            namemc_profile,
            display_order

        } = req.body;

        const result = await pool.query(

            `
            UPDATE players
            SET
                username = $1,
                kills = $2,
                deaths = $3,
                playtime = $4,
                rank = $5,
                avatar = $6,
                description = $7,
                namemc = $8,
                display_order = $9
            WHERE id = $10
            RETURNING *
            `,

            [

                username,
                kills,
                deaths,
                playtime,
                rank,
                avatar,
                description,
                namemc_profile,
                display_order,
                req.params.id

            ]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Player not found."
            });

        }

        res.json(result.rows[0]);

    }

    catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});
// ===========================
// DELETE PLAYER
// ===========================


router.delete("/:id", auth, async (req, res) => {

    try {

        const result = await pool.query(

            "DELETE FROM players WHERE id=$1 RETURNING *",

            [req.params.id]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Player not found."
            });

        }

        res.json({

            success: true,

            message: "Player deleted."

        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

module.exports = router;