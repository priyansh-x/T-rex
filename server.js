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
    const launch = db.prepare('DELETE FROM launches WHERE id = ?').run(req.params.id)
    res.sendStatus(204)
})

// using actual api from spacedevs
app.post('/sync', async(req,res) => {
    const response = await fetch('https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=5')
    // await means to callf etch but dont run the next line until the network response comes back
    const data = await response.json()

    const insert = db.prepare('INSERT INTO launches (name, date, status) VALUES (?,?,?)' )
    for(const launch of data.results){
        insert.run(launch.name,launch.net,launch.status.name)
    }
    // prepare is done outside the loop once and then we call .run multiple times inside 
    res.send(`synced ${data.results.length} launches`)
})

app.listen(8000)
