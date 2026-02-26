// routes/users.js
const express = require("express");
const authenticate = require("../middleware/authenticate");
const isAdmin = require("../middleware/isAdmin");
const users = require("../data/users");
const router = express.Router();

// GET all users
router.get("/", authenticate, isAdmin, (req, res) => {
  const safeUsers = users.map(u => ({ id: u.id, username: u.username, role: u.role }));
  res.json(safeUsers);
});

// POST add user
router.post("/", authenticate, isAdmin, (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password || !role) return res.status(400).json({ error: "All fields required" });

  if (users.some(u => u.username === username)) return res.status(400).json({ error: "Username exists" });

  const newUser = { id: users.length + 1, username, password, role };
  users.push(newUser);
  res.status(201).json({ id: newUser.id, username: newUser.username, role: newUser.role });
});

module.exports = router;