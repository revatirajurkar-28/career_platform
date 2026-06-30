const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

// 👇 Ye line add karo
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.send("Career Platform API is Running 🚀");
});

module.exports = app;