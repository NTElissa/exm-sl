import express from "express";
import isAuth from "../middleware/auth.js";
import { dailyStockOutReport, dailyStockStatus } from "../controllers/reportController.js";

const router = express.Router();

router.get("/stockout", isAuth, dailyStockOutReport);
router.get("/stockstatus", isAuth, dailyStockStatus);

export default router;
