const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      
    password: '#Mahir2005', // Double check this!
    database: 'bus_reservation'
});

db.connect(err => {
    if (err) throw err;
    console.log("MySQL Connected!");
});

// 1. Registration Endpoint
app.post('/register', (req, res) => {
    const { name, email, phone, password } = req.body;
    const sql = "INSERT INTO users (fullname, email, phone, password) VALUES (?, ?, ?, ?)";
    db.query(sql, [name, email, phone, password], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send({ message: "User registered!" });
    });
});

// 2. Booking Endpoint
// Updated Booking Route in server.js
app.post('/book', (req, res) => {
    const { name, email, phone, route, seat } = req.body;
    const sql = "INSERT INTO bookings (passenger_name, email, phone, route, seat_no) VALUES (?, ?, ?, ?, ?)";
    
    db.query(sql, [name, email, phone, route, seat], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        
        // Return the insertId (the unique ID from MySQL) to the frontend
        res.status(200).json({ 
            message: "Booking confirmed!", 
            bookingId: result.insertId 
        });
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));
// Login Route

app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
    
    db.query(sql, [email, password], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        
        if (results.length > 0) {
            res.status(200).json({ message: "Login successful!", user: results[0] });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    });
});
// Get all available routes
app.get('/api/routes', (req, res) => {
    const sql = "SELECT * FROM routes";
    db.query(sql, (err, results) => {
        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json(results);
    });
});
// Get unique starting points and destinations
app.get('/api/cities', (req, res) => {
    // This query gets all 'From' and 'To' locations and combines them into one unique list
    const sql = `
        SELECT DISTINCT route_name FROM routes
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        
        const cities = new Set();
        results.forEach(row => {
            const parts = row.route_name.split(' → ');
            if(parts[0]) cities.add(parts[0]);
            if(parts[1]) cities.add(parts[1]);
        });
        
        res.status(200).json(Array.from(cities).sort());
    });
});