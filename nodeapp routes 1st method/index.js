const express = require('express');
const app = express()

// db
require('./db');

// import route
const routes = require('./Routes');
const bodyParser = require('body-parser');

// usage
app.use(bodyParser.json());
app.use('/users', routes);


app.listen(3000, () => {
    console.log('running');
})