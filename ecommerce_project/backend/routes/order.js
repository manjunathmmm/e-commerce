import express from "express";
import Order from "../models/order.js";
import Cart from "../models/cart.js";

const router = express.Router();

router.post("/checkout", async (req, res) => {
  const { userId } = req.body;
  const cart = await Cart.findOne({ userId }).populate("products.productId");
  if (!cart) return res.status(400).json({ error: "Cart empty" });

  const total = cart.products.reduce(
    (sum, p) => sum + p.productId.price * p.quantity,
    0
  );

  const order = new Order({ userId, items: cart.products, total });
  await order.save();
  await Cart.deleteOne({ userId });

  res.json({ message: "Order placed", order });
});

export default router;
