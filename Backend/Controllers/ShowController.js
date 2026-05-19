const express = require('express');
const showService = require('../Services/ShowService');
const router = express.Router();

//GET ALL SHOWS
router.get('/',(req,res)=>{
    showService.getShows((err,list)=>{
        if(err) return res.status(500).json({error:err.message});
        if(list.length === 0 ) return res.status(404).json({message:"No Shows"})
        res.status(200).json(list);    
    })
})

//GET SHOWS BY THEATRE
router.get('/theatre/:theatreId',(req,res)=>{

    theatre_id = req.params.theatreId;
    showService.getShowsByTheatre(theatre_id,(err,list)=>{
        if(err) return res.status(500).json({error:err.message});
        if(list.length === 0 ) return res.status(404).json({message:"No Shows"})
        res.status(200).json(list);    
    })
})

//GET SHOWS BY TITLE
router.get('/title/:title',(req,res)=>{

    title = req.params.title;
    showService.getShowsByTitle(title,(err,list)=>{
        if(err) return res.status(500).json({error:err.message});
        if(list.length === 0 ) return res.status(404).json({message:"No Shows"})
        res.status(200).json(list);    
    })
})

//GET SHOWS BY DATE
router.get('/date/:date',(req,res)=>{

    date = req.params.date;
    showService.getShowsByDate(date,(err,list)=>{
        if(err) return res.status(500).json({error:err.message});
        if(list.length === 0 ) return res.status(404).json({message:"No Shows"})
        res.status(200).json(list);    
    })
})

//GET AVAILABLE SEATS OF A SHOWTIME
router.get('/seats/:showtimeId',(req,res)=>{
    showtimeId = req.params.showtimeId;
    showService.getSeatsByShowTime(showtimeId,(err,seats)=>{
        if(err) return res.status(500).json({error:err.message});
        if (!seats) return res.status(404).json({ message: "Showtime not found" });
        res.status(200).json(seats);
    })
    
})

//GET SHOWTIMES BY SHOW
router.get('/times/:showId', (req, res) => {
    const showId = req.params.showId;
    console.log("DEBUG: Backend received request for showId:", showId);

    showService.getShowtimes(showId, (err, list) => {
        if (err) {
            console.error("DEBUG: Database Error:", err);
            return res.status(500).json({ error: err.message });
        }
        
        // Log the actual results from the database
        console.log("DEBUG: Database results:", list);
        
        // If results are undefined or null, send an empty array
        res.status(200).json(list || []); 
    });
});

module.exports = router;