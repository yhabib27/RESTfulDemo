const express = require('express');
const app = express();
const path = require('path');
const methodOverride = require('method-override')
const { v4: uuid } = require('uuid');

app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(methodOverride('_method'))

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

comments = [
    {
        id: uuid(),
        username: 'Todd',
        comment: 'lol thats funny'
    },
    {
        id: uuid(),
        username: 'Rodd',
        comment: ' thats funny'
    },
    {
        id: uuid(),
        username: 'modd',
        comment: 'lol'
    },
    {
        id: uuid(),
        username: 'Dodd',
        comment: 'funny'
    }

]

app.get('/comments', (req, res) => {
    res.render('comments/index')
})

app.get('/new', (req, res) => {
    res.render('comments/new')
})

app.get('/comments/:id', (req, res) => {
    const { id } = req.params;
    const comment = comments.find(c => c.id === id);
    res.render('comments/show', { comment });

})

app.get('/comments/:id/edit', (req, res) => {
    const { id } = req.params;
    const comment = comments.find(c => c.id === id);
    res.render('comments/edit', { comment })
})

app.post('/comments', (req, res) => {
    const { username, comment } = req.body;
    comments.push({ username, comment, id: uuid() })
    res.redirect('/comments');
})

app.patch('/comments/:id', (req, res) => {
    const { id } = req.params;
    const newCommentText = req.body.comment;
    const foundComment = comments.find(c => c.id === id);
    foundComment.comment = newCommentText;
    res.redirect('/comments')
})

//delete
app.delete('/comments/:id', (req, res) => {
    const { id } = req.params;
    comments = comments.filter(c => c.id !== id);
    res.redirect('/comments');
})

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