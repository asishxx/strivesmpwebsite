const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const pool = require("../database");

//
// ===========================
// PUBLIC GET PRODUCTS
// ===========================
//

router.get("/public", async (req, res) => {

    try {

        const result = await pool.query(`
            SELECT
                id,
                name,
                description,
                image,
                price,
                buy_link,
                category
            FROM products
            ORDER BY id ASC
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
// ===========================
// ADMIN GET ALL PRODUCTS
// ===========================
//

router.get("/", auth, async (req, res) => {

    try {

        const result = await pool.query(`
            SELECT *
            FROM products
            ORDER BY id ASC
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
// ===========================
// GET SINGLE PRODUCT
// ===========================
//

router.get("/:id", auth, async (req, res) => {

    try {

        const result = await pool.query(

            "SELECT * FROM products WHERE id=$1",

            [req.params.id]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({

                message: "Product not found."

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
// ===========================
// CREATE PRODUCT
// ===========================
//

router.post("/", auth, async (req, res) => {

    try {

        const {

            name,
            description,
            image,
            price,
            buy_link,
            category

        } = req.body;

        if (!name || !price) {

            return res.status(400).json({

                message: "Product name and price are required."

            });

        }

        const result = await pool.query(

            `INSERT INTO products
            (
                name,
                description,
                image,
                price,
                buy_link,
                category
            )
            VALUES
            (
                $1,$2,$3,$4,$5,$6
            )
            RETURNING *`,

            [

                name,
                description,
                image,
                price,
                buy_link,
                category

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
// ===========================
// UPDATE PRODUCT
// ===========================
//

router.put("/:id", auth, async (req, res) => {

    try {

        const {

            name,
            description,
            image,
            price,
            buy_link,
            category

        } = req.body;

        if (!name || !price) {

            return res.status(400).json({

                message: "Product name and price are required."

            });

        }

        const result = await pool.query(

            `UPDATE products
             SET
                name=$1,
                description=$2,
                image=$3,
                price=$4,
                buy_link=$5,
                category=$6,
                updated_at=NOW()
             WHERE id=$7
             RETURNING *`,

            [

                name,
                description,
                image,
                price,
                buy_link,
                category,
                req.params.id

            ]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({

                message: "Product not found."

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
// ===========================
// DELETE PRODUCT
// ===========================
//

router.delete("/:id", auth, async (req, res) => {

    try {

        const result = await pool.query(

            "DELETE FROM products WHERE id=$1 RETURNING *",

            [req.params.id]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({

                message: "Product not found."

            });

        }

        res.json({

            success: true,

            message: "Product deleted successfully."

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