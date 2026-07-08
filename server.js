const express = require('express')

const app = express()
app.get('/', (req,res)=>{
    res.send('alive')
})

app.get('/launches', (req, res) => {
    res.json([
        { name: 'Falcon 9', date: '2026-08-01', status: 'upcoming' },
        { name: 'Starship', date: '2026-07-01', status: 'success' }
    ])
})

app.listen(8000)
