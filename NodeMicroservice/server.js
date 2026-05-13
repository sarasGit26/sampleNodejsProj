// const express = require('express');

// const app = express();

// app.get("/",(req, res) =>{
//     res.send("Hello World")
// })

// app.listen(3000,() =>{
//         console.log("Server is running -http://localhost:3000")
// })
import express from 'express'

// const express = require("express");

const app = express()
app.use(express.static('webapp'));

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.get('/Vendors', (req, res) => {
  res.send(
    [
      {"EmpID": 11272, "location": "Noida", "Name": "Saras"},
      {"EmpID": 11273, "location": "Noida", "Name": "Xyz"},
      {"EmpID": 11274, "location": "Noida", "Name": "Abc"}
    ]
  );
});

app.get('/tellaStory',(req, res) =>{
  res.sendFile(__dirname + "/webapp/story.txt");
})

app.listen(process.env.PORT || 3020, () => {
  console.log('Server is running on http://localhost:3020/Vendors')
})