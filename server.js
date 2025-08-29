const express = require('express');
const app = express();
require('dotenv').config();

const dbConfig = require('./db')
dbConfig()

const errorHandling = require('./errorhandler/errors')
const authRoutes = require('./routes/auth')
const postRoutes = require('./routes/post')

//middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/', express.static('public'));

//routes
app.use('/auth',authRoutes)
app.use('/posts',postRoutes)


app.use(errorHandling)
app.listen(3000, () => console.log('Server running on http://localhost:3000'));
module.exports = app

