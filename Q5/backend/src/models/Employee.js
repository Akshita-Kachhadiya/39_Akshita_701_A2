import mongoose from 'mongoose';

const EmployeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  empId: { type: String, required: true, unique: true },
  department: { type: String },
  designation: { type: String }
}, { timestamps: true });

export default mongoose.model('Employee', EmployeeSchema);
