// this is my simple node server that shows my dashboard

const express = require("express");
const app = express();

// Render gives us a port to use, or we use 3000 when running on my own computer
const PORT = process.env.PORT || 3000;

// this reads a greeting from an environment variable
// if no environment variable is set, it uses this backup message instead
const greeting = process.env.GREETING || "Hello from your deployed app!";

// this route sends the greeting back as json
app.get("/api/message", function (req, res) {
  res.json({ message: greeting });
});

// this serves all my files (html, css, js) from this folder
app.use(express.static(__dirname));

// start the server and print a message so i know it worked
app.listen(PORT, function () {
  console.log("Server is running on port " + PORT);
});
