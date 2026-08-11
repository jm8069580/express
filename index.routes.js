const express = require("express");
const router = express.Router();

let products = [{ id: 1, name: "Camiseta", description: "Large", price: 10.0 }];

router.get("/product", (req, res) => {
  res.json(products);
});

module.exports = router;
