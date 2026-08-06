const express = require("express");
const router = express.Router();

const pool = require("../database");
const auth = require("../middleware/auth");

//
// ==========================================
// GET SETTINGS
// GET /api/settings
// ==========================================
//

router.get("/", async (req, res) => {

    try {

        const result = await pool.query(

            `SELECT * FROM settings LIMIT 1`

        );

        if (result.rows.length === 0) {

            return res.status(404).json({

                message: "Settings not found."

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

//
// ==========================================
// UPDATE SETTINGS
// PUT /api/settings
// ==========================================
//

router.put("/", auth, async (req, res) => {

    try {

        const {

            server_name,
            server_ip,
            discord_link,
            youtube_link,
            logo

        } = req.body;
        const result = await pool.query(

            `
            UPDATE settings

            SET

                server_name = $1,
                server_ip = $2,
                discord_link = $3,
                youtube_link = $4,
                logo = $5,
                updated_at = NOW()

            WHERE id = 1

            RETURNING *
            `,

            [

                server_name,
                server_ip,
                discord_link,
                youtube_link,
                logo

            ]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({

                message: "Settings not found."

            });

        }

        res.json({

            success: true,

            message: "Settings updated successfully.",

            data: result.rows[0]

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
