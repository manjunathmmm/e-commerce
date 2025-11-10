import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";
import { MONGO_URI } from "./config.js";

import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/product.js";
import cartRoutes from "./routes/cart.js";
import orderRoutes from "./routes/order.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect(MONGO_URI).then(() => console.log("MongoDB connected"));

app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/cart", cartRoutes);
app.use("/orders", orderRoutes);

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
