const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../database");
const auth = require("../middleware/auth");
const rateLimit = require("express-rate-limit");
const { body, validationResult } = require("express-validator");

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        console.log("Rate limit triggered");
        res.status(429).json({
            success: false,
            message: "Too many login attempts. Try again in 15 minutes."
        });
    }
});

//
// LOGIN
//
router.post(
    "/login",
    loginLimiter,
    [
        body("username")
            .trim()
            .notEmpty()
            .withMessage("Username is required"),

        body("password")
            .notEmpty()
            .withMessage("Password is required")
    ],

    async (req, res) => {
        console.log("Login request reached");

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        try {

            const { username, password } = req.body;

            const result = await pool.query(
                "SELECT * FROM staff WHERE username = $1",
                [username]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    message: "Staff not found."
                });
            }

            const user = result.rows[0];

            const validPassword = await bcrypt.compare(
                password,
                user.password
            );

            if (!validPassword) {
                return res.status(401).json({
                    message: "Invalid password."
                });
            }

            const token = jwt.sign(
                {
                    id: user.id,
                    username: user.username,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "7d"
                }
            );

            res.json({
                success: true,
                token,
                staff: {
                    id: user.id,
                    username: user.username,
                    role: user.role
                }
            });

        } catch (err) {

            console.error(err);

            res.status(500).json({
                message: "Server Error"
            });

        }

    }
);
//
// PUBLIC STAFF
//
router.get("/public", async (req, res) => {

    try {

        const result = await pool.query(`
            SELECT
                id,
                username,
                role,
                avatar,
                description,
                discord,
                display_order
            FROM staff
            ORDER BY display_order ASC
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
// GET ALL STAFF
//
router.get("/", auth, async (req, res) => {

    try {

        const result = await pool.query(`
        SELECT
            id,
            username,
            role,
            avatar,
            description,
            discord,
            display_order,
            created_at
        FROM staff
        ORDER BY display_order ASC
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
// GET SINGLE STAFF
//
router.get("/:id", auth, async (req, res) => {

    try {

        const result = await pool.query(

            `SELECT
                id,
                username,
                role,
                avatar,
                description,
                discord,
                display_order
             FROM staff
             WHERE id = $1`,

            [req.params.id]

        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Staff not found."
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
// CREATE STAFF
//
router.post("/", auth, async (req, res) => {

    try {

        const {
        username,
        password,
        role,
        avatar,
        description,
        discord,
        display_order
        } = req.body;

        if (!username || !password || !role) {
            return res.status(400).json({
                message: "Username, password and role are required."
            });
        }

        const exists = await pool.query(
            "SELECT * FROM staff WHERE username = $1",
            [username]
        );

        if (exists.rows.length > 0) {
            return res.status(400).json({
                message: "Username already exists."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        console.log("Rows updated:", result.rowCount);
        console.log(result.rows[0]);

        const result = await pool.query(
        `
        INSERT INTO staff
        (
            username,
            password,
            role,
            avatar,
            description,
            discord,
            display_order
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7)
        RETURNING *
        `,
        [
        username,
        hashedPassword,
        role,
        avatar,
        description,
        discord,
        display_order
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

//
// UPDATE STAFF
//
router.put("/:id", auth, async (req, res) => {

    try {

        const {
            username,
            password,
            role,
            avatar,
            description,
            discord,
            display_order
        } = req.body;
        console.log("===== UPDATE STAFF =====");
        console.log("ID:", req.params.id);
        console.log("Username:", username);
        console.log("Password received:", password);

        let result;

        // If a new password is provided
        if (password && password.trim() !== "") {

            const hashedPassword = await bcrypt.hash(password, 10);

            result = await pool.query(
                `
                UPDATE staff
                SET
                    username = $1,
                    password = $2,
                    role = $3,
                    avatar = $4,
                    description = $5,
                    discord = $6,
                    display_order = $7
                WHERE id = $8
                RETURNING *;
                `,
                [
                    username,
                    hashedPassword,
                    role,
                    avatar,
                    description,
                    discord,
                    display_order,
                    req.params.id
                ]
            );

        } else {

            // Keep existing password if left blank
            result = await pool.query(
                `
                UPDATE staff
                SET
                    username = $1,
                    role = $2,
                    avatar = $3,
                    description = $4,
                    discord = $5,
                    display_order = $6
                WHERE id = $7
                RETURNING *;
                `,
                [
                    username,
                    role,
                    avatar,
                    description,
                    discord,
                    display_order,
                    req.params.id
                ]
            );

        }

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Staff not found."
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
// DELETE STAFF
//
router.delete("/:id", auth, async (req, res) => {

    try {

        const result = await pool.query(
            "DELETE FROM staff WHERE id=$1 RETURNING id",
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Staff not found."
            });
        }

        res.json({
            message: "Staff deleted successfully."
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

module.exports = router;