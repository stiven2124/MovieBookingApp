require('dotenv').config();
const cors = require('cors');
const express = require('express');
const app = express();

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());

// --- ROUTES ---

// Handles Theatre list and shows per theatre (GET /theatre/:theatreId)
app.use('/theatre', require('./Controllers/TheatreController'));

// Handles specific Show data and showtimes (GET /show/:showId/times)
app.use('/show', require('./Controllers/ShowController'));

// Handles creating, updating, and deleting bookings
app.use('/reservation', require('./Controllers/ReservationController'));

// Handles Auth (Login/Register)
app.use('/user', require('./Controllers/UserController'));

// --- SERVER START ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`-------------------------------------------`);
  console.log(`🎭 StageDoor Server Running on Port: ${PORT}`);
  console.log(`🔗 URL: http://localhost:${PORT}`);
  console.log(`-------------------------------------------`);
});