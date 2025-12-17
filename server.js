const express= require('express')
const app=express();
const session= require('express-session')

app.use(express.urlencoded({extended:false}));
const endpointroutes = require('./router/endpointroutes')
const mongoose = require('mongoose')
mongoose.connect('mongodb://127.0.0.1:27017/testing_express');

app.use(session({
    secret:'myscretkey',
    resave:false,
    saveUninitialized:false
}))

let port =5000

app.use(endpointroutes);
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.listen(port,console.log(`server is running on port ${port}`))

 