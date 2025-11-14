const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }))

app.get('/tacos', (req, res) => {
    res.send('GET the tacos website! ')
})

app.post('/tacos', (req, res) => {
    const { meat, qty } = req.body;
    res.send(`Heres your ${qty} ${meat} tacos`)
})


app.listen(8080, () => {
    console.log('on port 8080')
})