// models/Order.js
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  orderNumber: { type: String, required: true, unique: true },
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }, // Optional for now
    name: String,
    price: Number,
    quantity: Number,
    total: Number
  }],
  subtotal: { type: Number, required: true },
  tax: { type: Number, required: true },
  shippingCharge: { type: Number, required: true },
  total: { type: Number, required: true },
  paymentMethod: { type: String, required: true }, // 'card', 'upi', 'cod'
  paymentStatus: { type: String, default: 'pending' }, // 'pending', 'completed', 'failed'
  orderStatus: { type: String, default: 'pending' }, // 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'
  shippingStatus: { type: String, default: 'pending' }, // 'pending', 'processing', 'shipped', 'out_for_delivery', 'delivered', 'returned'
  shippingAddress: {
    fullName: String,
    address: String,
    city: String,
    state: String,
    pincode: String,
    phone: String
  },
  trackingNumber: String,
  estimatedDelivery: Date,
  orderDate: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Generate order number
orderSchema.pre('save', function(next) {
  if (!this.orderNumber) {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substr(2, 5).toUpperCase();
    this.orderNumber = `ORD${timestamp}${random}`;
    console.log('Generated order number:', this.orderNumber);
  }
  next();
});

// Ensure orderNumber is always set
orderSchema.pre('validate', function(next) {
  if (!this.orderNumber) {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substr(2, 5).toUpperCase();
    this.orderNumber = `ORD${timestamp}${random}`;
    console.log('Generated order number in validation:', this.orderNumber);
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema); 