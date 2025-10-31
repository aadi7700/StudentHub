import express from 'express';
import { Opportunity } from '../models/opportunity.js';

const router = express.Router();

// GET all opportunities
router.get('/', async (req, res) => {
  try {
    const opps = await Opportunity.find().sort({ createdAt: -1 });
    res.json(opps);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST new opportunity
router.post('/', async (req, res) => {
  const { title, link, type, description } = req.body;
  if (!title || !link || !type || !description) {
    return res.status(400).json({ message: 'All fields are required.' });
  }
  try {
    const newOpp = new Opportunity({ title, link, type, description });
    const savedOpp = await newOpp.save();
    res.status(201).json(savedOpp);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST upvote
router.post('/:id/upvote', async (req, res) => {
  try {
    const opp = await Opportunity.findById(req.params.id);
    if (!opp) return res.status(404).json({ message: 'Not found' });

    opp.upvotes += 1;
    const updatedOpp = await opp.save();
    res.json(updatedOpp);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
