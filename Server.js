const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());
app.use(cors({ origin: "http://localhost:3000" }));

mongoose.connect("mongodb://127.0.0.1:27017/Coffee")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB connection error:", err));

const contactSchema = new mongoose.Schema({
  name: String,
  mail: String,
  number: String,
});

const Contact = mongoose.model("Contact", contactSchema);

app.get("/", (req, res) => {
  res.send("Server is running ✅");
});

app.post("/contact", async (req, res) => {
  try {
    const { name, mail, number } = req.body;

    if (!name || !mail || !number) {
      return res.status(400).json({ message: "All fields required" });
    }

    await Contact.create({ name, mail, number });
    res.json({ message: "✅ Contact saved successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "❌ Server error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
