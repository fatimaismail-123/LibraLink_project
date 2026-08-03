const express = require("express");
const app = express();
const  DB  = require("./database").connectDB;

DB();


app.use(express.json());

app.listen(3001, ()=> {
 console.log("Server is running on port 3001");
});

