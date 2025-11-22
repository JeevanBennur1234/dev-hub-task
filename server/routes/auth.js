const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const router = express.Router();

const SECRET_KEY = 'super-secret-key-devhub'; // In production, use process.env.SECRET_KEY

// Validation Helpers
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidPassword = (password) => /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);

// Signup
router.post('/signup', async (req, res) => {
    const { username, email, password } = req.body;

    // Server-side Validation
    if (!username || !email || !password) {
        return res.status(400).json({ message: 'All fields are required.' });
    }
    if (!isValidEmail(email)) {
        return res.status(400).json({ message: 'Invalid email format.' });
    }
    if (!isValidPassword(password)) {
        return res.status(400).json({ message: 'Password must be at least 8 chars, with 1 uppercase & 1 number.' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const db = req.db;

        const sql = `INSERT INTO users (username, email, password, created_at) VALUES (?, ?, ?, datetime('now'))`;
        db.run(sql, [username, email, hashedPassword], function(err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint failed')) {
                    return res.status(400).json({ message: 'User with this email or username already exists.' });
                }
                console.error('DB Error:', err.message);
                return res.status(500).json({ message: 'Database error during signup.' });
            }
            res.status(201).json({ message: 'User created successfully.' });
        });
    } catch (error) {
        console.error('Signup Error:', error);
        res.status(500).json({ message: 'Server error.' });
    }
});

// Login
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    const db = req.db;
    const sql = `SELECT * FROM users WHERE email = ?`;
    
    db.get(sql, [email], async (err, user) => {
        if (err) {
            console.error('DB Error:', err.message);
            return res.status(500).json({ message: 'Database error.' });
        }
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        try {
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ message: 'Invalid credentials.' });
            }

            const token = jwt.sign(
                { id: user.id, username: user.username, email: user.email }, 
                SECRET_KEY, 
                { expiresIn: '1h' }
            );

            res.json({ 
                token, 
                user: { id: user.id, username: user.username, email: user.email } 
            });
        } catch (error) {
            console.error('Login Error:', error);
            res.status(500).json({ message: 'Server error.' });
        }
    });
});

module.exports = router;

