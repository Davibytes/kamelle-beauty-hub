const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  category: { type: String, required: true, enum: ['Hair Care', 'Skincare', 'Makeup', 'Wellness'] },
  price:    { type: Number, required: true },
  quantity: { type: Number, required: true, default: 0 },
  sold:     { type: Number, default: 0 },
  description: { type: String, default: '' },
  inStock:  { type: Boolean, default: true },
}, { timestamps: true });

// Auto-update inStock based on quantity
productSchema.pre('save', function (next) {
  this.inStock = this.quantity > 0;
  next();
});

module.exports = mongoose.model('Product', productSchema);