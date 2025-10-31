import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  fileUrl: { type: String, required: true },
  upvotes: { type: Number, default: 0 },
}, { timestamps: true });

const Note = mongoose.model('Note', noteSchema);

export default Note;
