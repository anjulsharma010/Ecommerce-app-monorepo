const Product = require("../models/product.model");


// POST /api/products
async function createProduct(req, res) {
    try {
        const { name, description, price, brand, category, images, sizes, stock } = req.body;
        const product = await product.create({ name, description, price, brand, category, images, sizes, stock });
        res.status(201).json({
            success: true,
            message: "Product created successfully",
            product,
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        })
    }
}

// GET /api/products
async function getProducts(req, res) {
    try {
        const products = await product.find().sort({ createdAt: -1 });
        res.status(200).json({
            message: "Products fetched successfully",
            success: true,
            data: products,
            count: products.length,
        })
    } catch (error) {
        res.sent(400).json({
            success: false,
            message: error.message,
        })
    }
}
// GET /api/products/:id
async function getProductById(req, res) {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
            })
        }
        const product = await product.findById(id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            })
        }
        res.status(200).json({
            success: true,
            message: "Product fetched successfully",
            data: product,
        })

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        })
    }
}
// PUT /api/products/:id
async function updateProduct(req, res) {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }
        return res.status(200).json({
            success: true,
            data: product,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
}

// DELETE /api/products/:id
async function deleteProduct(req, res) {
    try {
        const { id } = req.params;
        const product = await product.findByIdAndDelete(id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            })
        }
        res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            data: product,
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        })
    }
}


module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
}