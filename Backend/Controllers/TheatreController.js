const express = require('express');
const router = express.Router();
const theatreService = require('../Services/TheatreService');



//Get Theatres
router.get('/',  (req,res)=>{
    theatreService.getTheatres((err,list)=>{
        if(err) return res.status(500).json({error:err.message});
        if(list === 0) return res.status(404).json({message:"No Restaurant found"})
        res.status(200).json(list);
   });
   
})



module.exports = router;