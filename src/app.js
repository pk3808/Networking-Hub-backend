const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors());
app.use(express.json());

app.get('/', (req,res)=>{res.send("hello i am here to help u out");});

module.exports = app;
