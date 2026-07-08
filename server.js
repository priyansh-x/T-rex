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
    // .run prevents sql injection and user for insert,update,delte ( no rows to return )
    res.status(201).send('launch created')
})

app.get('/launches/:id',(req,res) => {
    const launch = db.prepare('SELECT * FROM launches WHERE id = ?').get(req.params.id)
    if(!launch) return res.status(404).send('id not found')
    res.json(launch)
})

app.delete('/launches/:id',(req,res) => {
    const launch = db.prepare('SELECT * FROM launches WHERE id = ?').run(req.params.id)
    if(!launch) return res.status(404).send('id not found')
    res.json(launch)
})

app.listen(8000)
