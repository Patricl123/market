// server.js
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");
const userRoutes = require("./routes/users");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/users", userRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));