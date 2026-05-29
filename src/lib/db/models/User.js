import mongoose from 'mongoose';

const schema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    hashedPassword: { type: String, required: true },
    stripeCustomerId: { type: String },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.User || mongoose.model('User', schema);