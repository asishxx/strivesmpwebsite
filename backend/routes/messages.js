const express = require("express");
const router = express.Router();
const pool = require("../database");
const auth = require("../middleware/auth");

//
// PUBLIC - SEND MESSAGE
//
router.post("/", async (req, res) => {

    try {

        const {
            name,
            email,
            minecraft_username,
            subject,
            message
        } = req.body;

        if (!name || !email || !subject || !message) {

            return res.status(400).json({
                message: "Please fill all required fields."
            });

        }

        const result = await pool.query(

            `INSERT INTO messages
            (
                name,
                email,
                minecraft_username,
                subject,
                message
            )
            VALUES
            ($1,$2,$3,$4,$5)
            RETURNING *`,

            [
                name,
                email,
                minecraft_username,
                subject,
                message
            ]

        );

        res.status(201).json({
            success: true,
            data: result.rows[0]
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

//
// ADMIN - GET ALL
//
router.get("/", auth, async (req, res) => {

    try {

        const result = await pool.query(

            `SELECT *
             FROM messages
             ORDER BY created_at DESC`

        );

        res.json(result.rows);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

//
// ADMIN - MARK AS READ
//
router.put("/:id", auth, async (req, res) => {

    try {

        const {
            status,
            is_important
        } = req.body;

        const result = await pool.query(

            `UPDATE messages
             SET
             status=$1,
             is_important=$2,
             updated_at=NOW()
             WHERE id=$3
             RETURNING *`,

            [
                status,
                is_important,
                req.params.id
            ]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Message not found."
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

//
// ADMIN - DELETE
//
router.delete("/:id", auth, async (req, res) => {

    try {

        const result = await pool.query(

            "DELETE FROM messages WHERE id=$1 RETURNING *",

            [req.params.id]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Message not found."
            });

        }

        res.json({
            success: true,
            message: "Message deleted."
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

module.exports = router;