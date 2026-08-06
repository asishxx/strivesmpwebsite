const express = require("express");
const router = express.Router();

const pool = require("../database");
const auth = require("../middleware/auth");

//
// ==========================================
// PUBLIC STORE PRODUCTS
// GET /api/store/public
// ==========================================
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
                old_price,
                category,
                buy_link,
                featured,
                visible,
                display_order
            FROM products
            WHERE visible = true
            ORDER BY
                category ASC,
                display_order ASC,
                id ASC
        `);

        res.json(result.rows);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});
//
// ==========================================
// ADMIN GET ALL PRODUCTS
// GET /api/store
// ==========================================
//
router.get("/", auth, async (req, res) => {

    try {

        const result = await pool.query(`
            SELECT
                id,
                name,
                description,
                image,
                price,
                old_price,
                category,
                buy_link,
                stock,
                featured,
                visible,
                display_order,
                created_at,
                updated_at
            FROM products
            ORDER BY
                category ASC,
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
// CREATE PRODUCT
// POST /api/store
// ==========================================
//
router.post("/", auth, async (req, res) => {

    try {

        const {

            name,
            description,
            image,
            price,
            old_price,
            category,
            buy_link,
            stock,
            featured,
            visible,
            display_order

        } = req.body;
        if (
            !name ||
            !price ||
            !category
        ) {

            return res.status(400).json({
                message: "Name, price and category are required."
            });

        }

        const result = await pool.query(

            `
            INSERT INTO products
            (
                name,
                description,
                image,
                price,
                old_price,
                category,
                buy_link,
                stock,
                featured,
                visible,
                display_order
            )

            VALUES

            (
                $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11
            )

            RETURNING *
            `,

            [

                name,
                description,
                image,
                price,
                old_price,
                category,
                buy_link,
                stock,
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
// UPDATE PRODUCT
// PUT /api/store/:id
// ==========================================
//

router.put("/:id", auth, async (req, res) => {

    try {

        const {

            name,
            description,
            image,
            price,
            old_price,
            category,
            buy_link,
            stock,
            featured,
            visible,
            display_order

        } = req.body;
        const result = await pool.query(

            `
            UPDATE products

            SET

                name = $1,
                description = $2,
                image = $3,
                price = $4,
                old_price = $5,
                category = $6,
                buy_link = $7,
                stock = $8,
                featured = $9,
                visible = $10,
                display_order = $11,
                updated_at = NOW()

            WHERE id = $12

            RETURNING *
            `,

            [

                name,
                description,
                image,
                price,
                old_price,
                category,
                buy_link,
                stock,
                featured,
                visible,
                display_order,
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
// ==========================================
// DELETE PRODUCT
// DELETE /api/store/:id
// ==========================================
//

router.delete("/:id", auth, async (req, res) => {

    try {

        const result = await pool.query(

            `
            DELETE FROM products
            WHERE id = $1
            RETURNING *
            `,

            [

                req.params.id

            ]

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

//
// ==========================================
// EXPORT ROUTER
// ==========================================
//

module.exports = router;