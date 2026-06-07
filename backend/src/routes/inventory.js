const router = require('express').Router();
const BloodInventory = require('../models/BloodInventory');

router.get('/', async (req, res) => {
  try {
    const inventory = await BloodInventory.find();
    res.json(inventory);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Seed initial inventory
router.post('/seed', async (req, res) => {
  try {
    const types = ['A+','A-','B+','B-','AB+','AB-','O+','O-'];
    const units  = [98,  28,  76,  15,  45,   12,  120,  32];
    await BloodInventory.deleteMany({});
    const docs = types.map((t, i) => ({ bloodType: t, units: units[i] }));
    await BloodInventory.insertMany(docs);
    res.json({ message: 'Inventory seeded!' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:bloodType', async (req, res) => {
  try {
    const inv = await BloodInventory.findOneAndUpdate(
      { bloodType: req.params.bloodType },
      { units: req.body.units, lastUpdated: Date.now() },
      { new: true, upsert: true }
    );
    res.json(inv);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

module.exports = router;