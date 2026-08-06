const express = require("express");
const router = express.Router();
const pool = require("../database");
const auth = require("../middleware/auth");

//
// ==============================
// PUBLIC ANNOUNCEMENTS
// ==============================
//

router.get("/public", async (req, res) => {

    try {

        const result = await pool.query(`

            SELECT

                id,

                title,

                short_description,

                content,

                image,

                category,

                pinned,

                featured,

                status,

                display_order,

                created_at

            FROM announcements

            WHERE status='Published'

            ORDER BY

                pinned DESC,

                featured DESC,

                display_order ASC,

                created_at DESC

        `);

        res.json(result.rows);

    }

    catch(err){

        console.error(err);

        res.status(500).json({

            message:"Server Error"

        });

    }

});

//
// ==============================
// ADMIN GET ALL
// ==============================
//

router.get("/", auth, async (req, res) => {

    try {

        const result = await pool.query(`

            SELECT *

            FROM announcements

            ORDER BY

                pinned DESC,

                featured DESC,

                display_order ASC,

                created_at DESC

        `);

        res.json(result.rows);

    }

    catch(err){

        console.error(err);

        res.status(500).json({

            message:"Server Error"

        });

    }

});
//
// ==============================
// CREATE ANNOUNCEMENT
// ==============================
//

router.post("/", auth, async (req, res) => {

    try {

        const {

            title,

            short_description,

            content,

            image,

            category,

            pinned,

            featured,

            status,

            display_order

        } = req.body;

        if (!title || !content) {

            return res.status(400).json({

                message: "Title and content are required."

            });

        }

        const result = await pool.query(

            `

            INSERT INTO announcements
            (

                title,

                short_description,

                content,

                image,

                category,

                pinned,

                featured,

                status,

                display_order

            )

            VALUES

            ($1,$2,$3,$4,$5,$6,$7,$8,$9)

            RETURNING *

            `,

            [

                title,

                short_description,

                content,

                image,

                category,

                pinned,

                featured,

                status,

                display_order

            ]

        );

        res.status(201).json(result.rows[0]);

    }

    catch(err){

        console.error(err);

        res.status(500).json({

            message:"Server Error"

        });

    }

});
//
// ==============================
// UPDATE ANNOUNCEMENT
// ==============================
//

router.put("/:id", auth, async (req, res) => {

    try {

        const {

            title,

            short_description,

            content,

            image,

            category,

            pinned,

            featured,

            status,

            display_order

        } = req.body;

        const result = await pool.query(

            `

            UPDATE announcements

            SET

                title=$1,

                short_description=$2,

                content=$3,

                image=$4,

                category=$5,

                pinned=$6,

                featured=$7,

                status=$8,

                display_order=$9,

                updated_at=NOW()

            WHERE id=$10

            RETURNING *

            `,

            [

                title,

                short_description,

                content,

                image,

                category,

                pinned,

                featured,

                status,

                display_order,

                req.params.id

            ]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({

                message: "Announcement not found."

            });

        }

        res.json(result.rows[0]);

    }

    catch(err){

        console.error(err);

        res.status(500).json({

            message:"Server Error"

        });

    }

});
//
// ==============================
// DELETE ANNOUNCEMENT
// ==============================
//

router.delete("/:id", auth, async (req, res) => {

    try {

        const result = await pool.query(

            "DELETE FROM announcements WHERE id=$1 RETURNING *",

            [req.params.id]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({

                message: "Announcement not found."

            });

        }

        res.json({

            success: true,

            message: "Announcement deleted successfully."

        });

    }

    catch(err){

        console.error(err);

        res.status(500).json({

            message:"Server Error"

        });

    }

});

module.exports = router;