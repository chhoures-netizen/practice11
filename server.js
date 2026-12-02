// this is my simple node server that shows my dashboard

const express = require("express");
const app = express();

// Render gives us a port to use, or we use 3000 when running on my own computer
const PORT = process.env.PORT || 3000;

// this serves all my files (html, css, js) from this folder
app.use(express.static(__dirname));

// start the server and print a message so i know it worked
app.listen(PORT, function () {
  console.log("Server is running on port " + PORT);
});
