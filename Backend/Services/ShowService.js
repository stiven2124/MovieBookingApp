const db = require('../Database/db');

function getShows(done){
    db.connect();
    const sql = 'SELECT * FROM shows'

    db.query(sql,(err,results)=>{
        if(err) return done(err,null);

        if(results.length == 0) return done(new Error("No Shows"),null)
        else return done(null,results);    
    })

}

function getShowsByTheatre(theatreId,done){
    db.connect();
    const sql = 'SELECT * FROM shows WHERE theatre_id = ?'

    db.query(sql,[theatreId],(err,results)=>{
        if(err) return done(err,null);

        if(results.length == 0) return done(new Error("No Shows on that theater"),null)
        else return done(null,results);    
    })
}

function getShowsByTitle(title,done){
    db.connect();
    const sql = 'SELECT * FROM shows WHERE title LIKE ?'
    
    db.query(sql,[`%${title}%`],(err,results)=>{
        if(err) return done(err,null);

        if(results.length == 0) return done(new Error("No Shows with that title"),null)
        else return done(null,results);    
    })
}

function getShowsByDate(date,done){
    db.connect();
    const sql = 'SELECT DISTINCT s.* FROM shows s JOIN showtimes st ON s.show_id = st.show_id WHERE st.show_date = ?'

    db.query(sql,[date],(err,results)=>{
        if(err) return done(err,null);

        if(results.length == 0) return done(new Error("No Shows on that date"),null)
        else return done(null,results);    
    })
}

function getSeatsByShowTime(showtimeId, done) {
    db.connect();
    // Seats are not specified -> I assume it has 100
    const sql = `
        SELECT 
            (100 - IFNULL(SUM(r.seats_count), 0)) AS available_seats 
        FROM showtimes st
        LEFT JOIN reservations r ON st.show_time_id = r.show_time_id
        WHERE st.show_time_id = ?
    `;

    db.query(sql, [showtimeId], (err, results) => {
        if (err) return done(err, null);
        
        if (results.length === 0) return done(new Error("Showtime not found"), null);
        
        return done(null, results[0]); 
    });
}

function getShowtimes(showId,done){
    db.connect();
    const sql = "SELECT show_time_id, show_date, show_time FROM showtimes WHERE show_id = ?";

    db.query(sql,[showId],(err,results)=>{
        if(err) return done(err,null);
        else return done(null,results);
    })

}
module.exports={getShows,getShowsByTheatre,getShowsByDate,getShowsByTitle,getSeatsByShowTime,getShowtimes}