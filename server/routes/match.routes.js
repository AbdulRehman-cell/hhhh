const express = require('express');
const router = express.Router();
const Match = require('../models/Match');

// GET all matches
router.get('/', async (req, res) => {
  try {
    const matches = await Match.find();
    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching matches' });
  }
});

// GET single match
router.get('/:id', async (req, res) => {
  try {
    const match = await Match.findById(req.params.id);
    if (!match) return res.status(404).json({ message: 'Match not found' });
    res.json(match);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching match' });
  }
});

// CREATE match
router.post('/', async (req, res) => {
  try {
    const { userOne, userTwo, status } = req.body;
    if (!userOne || !userTwo) {
      return res.status(400).json({ message: 'Both userOne and userTwo are required' });
    }
    const newMatch = new Match({ userOne, userTwo, status: status || 'pending' });
    await newMatch.save();
    res.status(201).json(newMatch);
  } catch (error) {
    res.status(500).json({ message: 'Server error while creating match' });
  }
});

// UPDATE match
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const match = await Match.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!match) return res.status(404).json({ message: 'Match not found' });
    res.json(match);
  } catch (error) {
    res.status(500).json({ message: 'Server error while updating match' });
  }
});

// DELETE match
router.delete('/:id', async (req, res) => {
  try {
    const match = await Match.findByIdAndDelete(req.params.id);
    if (!match) return res.status(404).json({ message: 'Match not found' });
    res.json({ message: 'Match deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error while deleting match' });
  }
});

module.exports = router;