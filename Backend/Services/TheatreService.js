const db = require('../Database/db');

function getTheatres(done){
    db.connect;
    sql = 'SELECT * FROM theatres'

    db.query(sql,(err,results)=>{

        if(err) return done(err,null);
        return done(null,results);
    })
}


module.exports = {getTheatres} 