const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  adminId: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  empId: { type: String, unique: true },
  name: String,
  email: { type: String, unique: true },
  password: String, // hashed
  basic: Number,
  hra: Number,
  allowances: Number,
  gross: Number,
  tax: Number,
  net: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Employee', employeeSchema);
