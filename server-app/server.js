const express = require("express");
// Load environment variables from .env (if present)
require('dotenv').config();
const mongoose = require("mongoose");
const cors = require("cors");
const vendorRoutes = require("./routes/vendors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB (Atlas or Local)
// The connection string/template should be kept in environment variables.
// .env should contain a template with the placeholder <db_password> and a DB_PASSWORD value.
// Example in .env (created by this script):
// MONGODB_URI_TEMPLATE=mongodb+srv://allan_1234:<db_password>@cluster0.lkitjdb.mongodb.net/marketplace?appName=Cluster0
// DB_PASSWORD=your_db_password_here
const mongoTemplate = process.env.MONGODB_URI_TEMPLATE || process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/marketplace";
const dbPassword = process.env.DB_PASSWORD || "";
const mongoURI = mongoTemplate.includes('<db_password>')
  ? mongoTemplate.replace('<db_password>', encodeURIComponent(dbPassword))
  : mongoTemplate;

mongoose.connect(mongoURI)
  .then(() => console.log("✅ Connected to MongoDB (Marketplace Database)"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

app.get("/", (req, res) => {
  res.send("Welcome to the Multi-Vendor Marketplace API 🚀");
});

app.use("/api", vendorRoutes);

const PORT = process.env.PORT || 7000;
app.listen(PORT, () => console.log(`Server running on http://0.0.0.0:${PORT}`));
