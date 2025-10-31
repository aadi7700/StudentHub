import mongoose from 'mongoose';

const videoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  link: { type: String, required: true },
  tag: { type: String, required: true },
  upvotes: { type: Number, default: 0 },
  thumbnail: { type: String },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // optional
}, {
  timestamps: true,
});

export default mongoose.model('Video', videoSchema);
