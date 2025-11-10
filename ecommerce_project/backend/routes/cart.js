import express from "express";
import Cart from "../models/cart.js";

const router = express.Router();

router.post("/add", async (req, res) => {
  const { userId, productId, quantity } = req.body;
  let cart = await Cart.findOne({ userId });
  if (!cart) cart = new Cart({ userId, products: [] });
  cart.products.push({ productId, quantity });
  await cart.save();
  res.json(cart);
});

router.post("/remove", async (req, res) => {
  const { userId, productId } = req.body;
  const cart = await Cart.findOne({ userId });
  cart.products = cart.products.filter(p => p.productId != productId);
  await cart.save();
  res.json(cart);
});

export default router;
