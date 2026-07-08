const db = require('./db')
const express = require('express')

const app = express()
app.use(express.json())

app.get('/', (req,res)=>{
    res.send('alive')
})

app.get('/launches', (req, res) => {
    const launches = db.prepare('SELECT * FROM launches').all()
    res.json(launches)
})

app.post('/launches',(req,res) => { 
    const {name,date,status} = req.body
    db.prepare('INSERT INTO launches (name,date,status) VALUES (?,?,?)').run(name,date,status)
    // .run prevents sql injection and user for inser,update,delte ( no rows to return )
    res.status(201).send('launch created')
})

app.listen(8000)
