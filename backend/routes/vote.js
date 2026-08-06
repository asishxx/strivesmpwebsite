const express = require("express");
const router = express.Router();

const pool = require("../database");
const auth = require("../middleware/auth");

//
// ==========================================
// PUBLIC VOTE SITES
// GET /api/vote/public
// ==========================================
//

router.get("/public", async (req, res) => {

    try {

        const result = await pool.query(`

            SELECT
                id,
                name,
                description,
                logo,
                vote_link,
                reward,
                featured,
                visible,
                display_order

            FROM vote_sites

            WHERE visible = TRUE

            ORDER BY
                featured DESC,
                display_order ASC,
                id ASC

        `);

        res.json(result.rows);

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
// ADMIN GET ALL
// GET /api/vote
// ==========================================
//

router.get("/", auth, async (req, res) => {

    try {

        const result = await pool.query(`

            SELECT
                id,
                name,
                description,
                logo,
                vote_link,
                reward,
                featured,
                visible,
                display_order,
                created_at,
                updated_at

            FROM vote_sites

            ORDER BY
                featured DESC,
                display_order ASC,
                id ASC

        `);

        res.json(result.rows);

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
// GET SINGLE VOTE SITE
// GET /api/vote/:id
// ==========================================
//

router.get("/:id", auth, async (req, res) => {

    try {

        const result = await pool.query(

            `

            SELECT *

            FROM vote_sites

            WHERE id = $1

            `,

            [req.params.id]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Vote site not found."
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
// CREATE VOTE SITE
// POST /api/vote
// ==========================================
//

router.post("/", auth, async (req, res) => {

    try {

        const {

            name,
            description,
            logo,
            vote_link,
            reward,
            featured,
            visible,
            display_order

        } = req.body;

        if (!name || !vote_link) {

            return res.status(400).json({
                message: "Name and Vote Link are required."
            });

        }

        const result = await pool.query(

            `

            INSERT INTO vote_sites
            (
                name,
                description,
                logo,
                vote_link,
                reward,
                featured,
                visible,
                display_order
            )

            VALUES
            (
                $1,$2,$3,$4,$5,$6,$7,$8
            )

            RETURNING *

            `,

            [

                name,
                description,
                logo,
                vote_link,
                reward,
                featured,
                visible,
                display_order

            ]

        );

        res.status(201).json(result.rows[0]);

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
// UPDATE VOTE SITE
// PUT /api/vote/:id
// ==========================================
//

router.put("/:id", auth, async (req, res) => {

    try {

        const {

            name,
            description,
            logo,
            vote_link,
            reward,
            featured,
            visible,
            display_order

        } = req.body;

        const result = await pool.query(

            `

            UPDATE vote_sites

            SET

                name = $1,
                description = $2,
                logo = $3,
                vote_link = $4,
                reward = $5,
                featured = $6,
                visible = $7,
                display_order = $8,
                updated_at = NOW()

            WHERE id = $9

            RETURNING *

            `,

            [

                name,
                description,
                logo,
                vote_link,
                reward,
                featured,
                visible,
                display_order,
                req.params.id

            ]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Vote site not found."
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
// DELETE VOTE SITE
// DELETE /api/vote/:id
// ==========================================
//

router.delete("/:id", auth, async (req, res) => {

    try {

        const result = await pool.query(

            `

            DELETE FROM vote_sites

            WHERE id = $1

            RETURNING *

            `,

            [req.params.id]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Vote site not found."
            });

        }

        res.json({

            success: true,
            message: "Vote site deleted successfully."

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