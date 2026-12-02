
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  createPayment,
  getPayments
} from "../controllers/paymentController.js";

const router = express.Router();

router.post("/create", authMiddleware, createPayment);
router.get("/all", authMiddleware, getPayments);

export default router;
