import mongoose from 'mongoose';

const SubscriptionSchema = new mongoose.Schema({
  userId:               { type: String, required: true, unique: true },
  stripeSubscriptionId: { type: String },
  stripeCustomerId:     { type: String },
  status:               { type: String, enum: ['trialing', 'active', 'past_due', 'canceled', 'incomplete'], default: 'trialing',},
  planId:               { type: String, default: 'pro' },
  currentPeriodEnd:     { type: Date },
  trialEndsAt:          { type: Date },
  cancelAtPeriodEnd:    { type: Boolean, default: false },
  createdAt:            { type: Date, default: Date.now },
  updatedAt:            { type: Date, default: Date.now },
});

export default mongoose.models.Subscription || mongoose.model('Subscription', SubscriptionSchema);