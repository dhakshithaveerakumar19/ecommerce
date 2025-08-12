const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true,
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    match: /^[0-9]{10}$/, // Basic 10-digit phone validation
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: /^\S+@\S+\.\S+$/, // Basic email pattern
  },
  password: {
    type: String,
    required: true,
    minlength: 6, // You can adjust password strength here
  },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
