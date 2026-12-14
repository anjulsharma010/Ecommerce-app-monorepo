const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        default: "",
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    brand: {
        type: String,
        trim: true,
        default: "",
      },
      category: {
        type: String,
        trim: true,
        default: "sneakers",
      },
      images: {
        type: [String],
        default: [],
      },
      sizes: {
        type: [Number],
        default: [],
      },
      stock: {
        type: Number,
        default: 0,
        min: 0,
      },
      isActive: {
        type: Boolean,
        default: true,
      },
    },
    { timestamps: true}

)

module.exports = mongoose.model("Product", productSchema)