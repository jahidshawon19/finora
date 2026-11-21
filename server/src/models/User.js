import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  monthlyIncome: { type: Number, default: 37000, min: 0 },
  currency: { type: String, default: 'BDT' }
}, { timestamps: true });
export default mongoose.model('User', userSchema);
