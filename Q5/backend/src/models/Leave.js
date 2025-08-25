import mongoose from 'mongoose';

const LeaveSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  date: { type: String, required: true },
  reason: { type: String, required: true },
  grant: { type: String, enum: ['yes', 'no'], default: 'no' }
}, { timestamps: true });

export default mongoose.model('Leave', LeaveSchema);
