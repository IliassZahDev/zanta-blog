const express = require("express");
const port = process.env.PORT || 3000;

const app = express();

app.get("/api/users", (req, res) => {
  res.json([
    {
      name: "iliass",
      age: 15
    },
    {
      name: "adam",
      age: 40
    },
  ])
})

app.listen(port)