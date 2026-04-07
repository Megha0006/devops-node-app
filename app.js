const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Hello Megha Your DevOps Journey Starts Here");

});
app.listen(3000,() => {
    console.log("server running on port 3000");
    });