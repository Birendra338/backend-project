const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running ");
});

app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from backend" });
});

app.post("/api/data", (req, res) => {
  const data = req.body;
  res.json({ received: data });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});