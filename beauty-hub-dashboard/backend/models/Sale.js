const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
  product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  productName: { type: String, required: true },
  quantity: { type: Number, required: true },
  total:    { type: Number, required: true },
  staff:    { type: String, default: 'Admin' },
}, { timestamps: true });

module.exports = mongoose.model('Sale', saleSchema);