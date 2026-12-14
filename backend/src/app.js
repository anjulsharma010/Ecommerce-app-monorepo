require("dotenv").config();

const express = require("express")
const connectDB = require("./config/db");
const productRoutes = require("./routes/product.routes");

const app = express();
const port = process.env.PORT;

app.use(express.json());

app.use("/health", (req, res) => {
    res.send("Server started ")
})

app.use("/api/products", productRoutes);

connectDB().then(()=>{
    app.listen(port, ()=>{
        console.log("Server started running on port " + port)
    })
})
.catch((error)=>{
    console.error("DB connection failed:", error);
    process.exit(1);
})
