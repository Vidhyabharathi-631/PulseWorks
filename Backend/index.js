const express = require("express");
const app = express();
const data = require("./db/db");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/task");
const userRoutes = require("./routes/user");
const cookieParser = require("cookie-parser");

require("dotenv").config();
data.connect();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "*",
  }),
);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/task", taskRoutes);
app.use("/api/v1/user", userRoutes);
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "The data is running properly",
  });
});

const PORT = process.env.PORT || process.env.port || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`APP is running on port ${PORT}`);
});