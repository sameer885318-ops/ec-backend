
import Order from "../models/Order.js";
import Payment from "../models/Payment.js";
import crypto from "crypto";

export const createPayment = async (req, res) => {
  try {
    const { amount, currency = "INR" } = req.body;

    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid amount is required"
      });
    }

    const order = await Order.create({
      user: req.user.id,
      orderId: "ORD-" + crypto.randomUUID(),
      amount,
      currency,
      status: "pending"
    });

    const payment = await Payment.create({
      order: order._id,
      user: req.user.id,
      paymentId: "PAY-" + crypto.randomUUID(),
      amount,
      gateway: "test",
      status: "created"
    });

    res.status(201).json({
      success: true,
      message: "Payment record created",
      order,
      payment
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find({
      user: req.user.id
    }).populate("order");

    res.status(200).json({
      success: true,
      count: payments.length,
      payments
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
