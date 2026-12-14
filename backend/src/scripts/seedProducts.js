require("dotenv").config({ path: require("path").join(__dirname, "../../.env") });

const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Product = require("../models/product.model");

async function seed() {
  const file = path.join(__dirname, "../../data/products.seed.json");
  if (!fs.existsSync(file)) {
    throw new Error(`Seed file not found: ${file}`);
  }

  const products = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!Array.isArray(products) || products.length === 0) {
    throw new Error("Seed file must be a non-empty JSON array");
  }

  await connectDB();

  // optional: clear existing products before insert
  // await Product.deleteMany({});

  const result = await Product.insertMany(products, { ordered: false });
  console.log(`Inserted ${result.length} products`);
}

seed()
  .catch((err) => {
    console.error("Seed failed:", err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
