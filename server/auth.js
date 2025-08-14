const express = require('express');
const router = express.Router();

// Dummy akun (sementara)
const USERNAME = 'admin';
const PASSWORD = '12345';

// Login endpoint
router.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (username === USERNAME && password === PASSWORD) {
        req.session.user = username;
        return res.json({ success: true });
    }
    res.json({ success: false, message: 'Username atau password salah!' });
});

// Logout endpoint
router.post('/logout', (req, res) => {
    req.session.destroy(() => {
        res.json({ success: true });
    });
});

module.exports = router;
