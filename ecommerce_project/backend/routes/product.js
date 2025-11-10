import express from "express";
import Product from "../models/product.js";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config.js";

const router = express.Router();

function verifyAdmin(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });
  const decoded = jwt.verify(token, JWT_SECRET);
  if (decoded.role !== "admin") return res.status(403).json({ error: "Access denied" });
  next();
}

router.post("/", verifyAdmin, async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

router.put("/:id", verifyAdmin, async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
});

router.delete("/:id", verifyAdmin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});

router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

export default router;
