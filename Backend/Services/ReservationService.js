const db = require('../Database/db');

function getReservations(userId, done) {
    // JOINing to get Show Title and Theatre Name for the user
    const sql = `
        SELECT r.*, s.title, t.name as theatreName, st.show_date, st.show_time 
        FROM reservations r 
        JOIN shows s ON r.show_id = s.show_id 
        JOIN theatres t ON s.theatre_id = t.theatre_id
        JOIN showtimes st ON r.show_time_id = st.show_time_id
        WHERE r.user_id = ?`;

    db.query(sql, [userId], (err, results) => {
        if (err) return done(err, null);
        return done(null, results);
    });
}

function createReservation(userId, showId, showTimeId, seatsCount, done) {
    const sql = 'INSERT INTO reservations (user_id, show_id, show_time_id, seats_count) VALUES (?, ?, ?, ?)';

    db.query(sql, [userId, showId, showTimeId, seatsCount], (err, results) => {
        if (err) return done(err, null);

        const newReservation = {
            id: results.insertId,
            userId,
            showId,
            showTimeId,
            seatsCount
        };
        done(null, newReservation);
    });
}

function updateReservation(resId, seatsCount, done) {
    const sql = 'UPDATE reservations SET seats_count = ? WHERE reservation_id = ?';
    db.query(sql, [seatsCount, resId], (err, results) => {
        if (err) return done(err, null);
        if (results.affectedRows === 0) return done(new Error("Reservation not found"), null);

        done(null, { id: resId, seatsCount });
    });
}

function deleteReservation(resId, done) {
    const sql = 'DELETE FROM reservations WHERE reservation_id = ?';
    db.query(sql, [resId], (err, results) => {
        if (err) return done(err, null);
        if (results.affectedRows === 0) return done(new Error("Reservation not found"), null);
        done(null, results);
    });
}

module.exports = { createReservation, getReservations, updateReservation, deleteReservation };