import express from "express";
import isAuth from "../middleware/auth.js";
import { createSparePart, listSpareParts } from "../controllers/sparePartController.js";

const router = express.Router();

router.post("/", isAuth, createSparePart);
router.get("/", isAuth, listSpareParts);

export default router;
