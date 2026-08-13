const express = require("express");
const app = express();
const graphqlHTTP = require ('express-graphql').graphqlHTTP;
const schema = require('./schema/schema')
const mongoose = require ('mongoose')
require('dotenv').config()


const port = process.env.PORT 

app.use('/doyin', graphqlHTTP ({
    schema,
    graphiql:true
}))


const mongoDB = process.env.MONGODB
mongoose.connect(process.env.MONGODB)
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('Error connecting to MongoDB:', err));