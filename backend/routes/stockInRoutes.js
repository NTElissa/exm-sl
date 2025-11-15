import express from "express";
import isAuth from "../middleware/auth.js";
import { createStockIn } from "../controllers/stockInController.js";

const router = express.Router();

router.post("/", isAuth, createStockIn);

export default router;
