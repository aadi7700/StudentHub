import mongoose from 'mongoose';

const opportunitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    link: { type: String, required: true },
    type: { type: String, required: true },
    description: { type: String, required: true },
    upvotes: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const Opportunity = mongoose.model('Opportunity', opportunitySchema);
