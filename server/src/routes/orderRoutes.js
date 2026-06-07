const express = require('express');
const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post(
  '/',
  protect,
  asyncHandler(async (req, res) => {
    const { orderItems, shippingAddress, paymentMethod, totalPrice } = req.body;
    if (!orderItems || orderItems.length === 0) {
      res.status(400);
      throw new Error('No order items');
    }
    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      totalPrice,
    });
    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  })
);

router.get(
  '/',
  protect,
  asyncHandler(async (req, res) => {
    if (req.user.role === 'admin') {
      const orders = await Order.find({}).populate('user', 'name email');
      return res.json(orders);
    }
    const orders = await Order.find({ user: req.user._id }).populate('user', 'name email');
    res.json(orders);
  })
);

router.put(
  '/:id/status',
  protect,
  admin,
  asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);
    if (order) {
      order.status = req.body.status || order.status;
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404);
      throw new Error('Order not found');
    }
  })
);

module.exports = router;
