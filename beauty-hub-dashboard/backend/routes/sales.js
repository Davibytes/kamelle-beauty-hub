const express = require('express');
const router  = express.Router();
const Sale    = require('../models/Sale');
const Product = require('../models/Product');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/sales — admin only
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const sales = await Sale.find().sort({ createdAt: -1 });
    res.json(sales);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// GET /api/sales/analytics — monthly totals for chart
router.get('/analytics', protect, adminOnly, async (req, res) => {
  try {
    const result = await Sale.aggregate([
      {
        $group: {
          _id: { $month: '$createdAt' },
          revenue: { $sum: '$total' },
          transactions: { $sum: 1 }
        }
      },
      { $sort: { '_id': 1 } }
    ]);
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const data = result.map(r => ({
      month: months[r._id - 1],
      revenue: r.revenue,
      transactions: r.transactions
    }));
    res.json(data);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// POST /api/sales — admin only
router.post('/', protect, adminOnly, async (req, res) => {
  const { productId, quantity } = req.body;
  try {
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (product.quantity < quantity) return res.status(400).json({ message: 'Not enough stock' });

    // Deduct stock, increase sold count
    product.quantity -= quantity;
    product.sold     += quantity;
    await product.save();

    const sale = await Sale.create({
      product: product._id,
      productName: product.name,
      quantity,
      total: product.price * quantity,
    });
    res.status(201).json(sale);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

module.exports = router;