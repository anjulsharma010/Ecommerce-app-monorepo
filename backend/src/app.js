require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
const port = process.env.PORT || 1008;

const allowedOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
  })
);

app.use(express.json());

app.get("/health", (req, res) => {
  res.send("Server started");
});

app.use("/api", require("./routes/index"));     // http://localhost:1008/api/products

connectDB()
  .then(() => {
    app.listen(port, "0.0.0.0", () => {
      console.log("Server started running on port " + port);
    });
  })
  .catch((error) => {
    console.error("DB connection failed:", error);
    process.exit(1);
  });
