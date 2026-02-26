// routes/products.js
const express = require("express");
const authenticate = require("../middleware/authenticate");
const isAdmin = require("../middleware/isAdmin");

const router = express.Router();

let products = [
  { id: 1, name: "Laptop", price: 800 },
  { id: 2, name: "Phone", price: 500 },
];

// Public GET
router.get("/", (req, res) => res.json(products));

// POST → users or admin
router.post("/", authenticate, (req, res) => {
  if (!["user", "admin"].includes(req.user.role)) return res.status(403).json({ error: "Unauthorized" });

  const { name, price } = req.body;
  const newProduct = { id: products.length + 1, name, price };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT → users or admin
router.put("/:id", authenticate, (req, res) => {
  if (!["user", "admin"].includes(req.user.role)) return res.status(403).json({ error: "Unauthorized" });

  const product = products.find(p => p.id == req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });

  const { name, price } = req.body;
  product.name = name || product.name;
  product.price = price || product.price;
  res.json(product);
});

// DELETE → admin only
router.delete("/:id", authenticate, isAdmin, (req, res) => {
  const index = products.findIndex(p => p.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: "Product not found" });

  products.splice(index, 1);
  res.status(204).send();
});

module.exports = router;