import express from 'express';
import Video from '../models/videoModel.js';

const router = express.Router();

// Get all videos
router.get('/', async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Post a new video
router.post('/', async (req, res) => {
  const { title, link, tag, thumbnail } = req.body;

  if (!title || !link || !tag || !thumbnail) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const newVideo = await Video.create({
      title,
      link,
      tag,
      thumbnail,
    });

    res.status(201).json(newVideo);
  } catch (err) {
    res.status(500).json({ message: 'Error saving video' });
  }
});

// Optional: Upvote a video
router.post('/:id/upvote', async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });

    video.upvotes += 1;
    await video.save();
    res.json(video);
  } catch (err) {
    res.status(500).json({ message: 'Upvote failed' });
  }
});

export default router;
