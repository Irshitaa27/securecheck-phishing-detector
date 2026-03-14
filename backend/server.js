console.log("Server file loaded");

const express = require("express");
const cors = require("cors");
const checkPhishing = require("./phishingRules");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/check", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.json({ status: "error", message: "No text provided" });
  }

  const result = checkPhishing(text);
  res.json(result);
});

app.get("/", (req, res) => {
  res.send("Phishing Detection API Running...");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});