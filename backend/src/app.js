require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
const port = process.env.PORT || 1008;

// .env se allowed frontend URLs lo (comma se alag), empty hatado
// example: CORS_ORIGIN=http://localhost:3000,http://localhost:5173
const allowedOrigins = (process.env.CORS_ORIGIN || "")
  .split(",") //comma se alag karega
  .map((origin) => origin.trim()) //Empty values remove karega
  .filter(Boolean); //Empty values remove karega

// CORS = browser dusri domain se request allow karega ya nahi
app.use(
  cors({
    origin(origin, callback) {
      // origin nahi (Postman/server call) OR list khali OR list mein hai → allow
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true); // null = error nahi, true = allow
      }
      // list mein nahi hai → block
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
    app.listen(port, () => {
      console.log("Server started running on port " + port);
    });
  })
  .catch((error) => {
    console.error("DB connection failed:", error);
    process.exit(1);
  });
