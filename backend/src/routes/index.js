const router = require("express").Router();

router.use("/products", require("./product.routes"));
module.exports = router;
