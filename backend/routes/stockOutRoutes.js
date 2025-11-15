import express from "express";
import isAuth from "../middleware/auth.js";
import stockOutController from "../controllers/stockOutController.js";

const router = express.Router();

router.post("/", isAuth, stockOutController.createStockOut);
router.get("/", isAuth, stockOutController.getAllStockOut);
router.put("/:id", isAuth, stockOutController.updateStockOut);
router.delete("/:id", isAuth, stockOutController.deleteStockOut);

export default router;
