const router = require('express').Router();
const Camp = require('../models/Camp');

router.get('/', async (req, res) => {
  try {
    const camps = await Camp.find().sort({ date: 1 });
    res.json(camps);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const camp = new Camp(req.body);
    await camp.save();
    res.status(201).json(camp);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

router.put('/:id', async (req, res) => {
  try {
    const camp = await Camp.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(camp);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await Camp.findByIdAndDelete(req.params.id);
    res.json({ message: 'Camp deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;