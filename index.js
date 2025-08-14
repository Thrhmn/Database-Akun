const express = require('express');
const session = require('express-session');
const path = require('path');

const authRoutes = require('./server/auth');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session setup
app.use(session({
    secret: 'rahasia_gak_boleh_bocor',
    resave: false,
    saveUninitialized: false
}));

// Serve frontend
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api', authRoutes);

// Proteksi dashboard
app.get('/dashboard', (req, res) => {
    if (!req.session.user) {
        return res.redirect('/login.html');
    }
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// Start server
app.listen(3000, () => console.log('Server jalan di http://localhost:3000'));
