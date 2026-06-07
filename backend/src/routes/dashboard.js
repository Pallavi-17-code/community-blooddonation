const router = require('express').Router();
const Donor         = require('../models/Donor');
const BloodRequest  = require('../models/BloodRequest');
const Camp          = require('../models/Camp');
const BloodInventory = require('../models/BloodInventory');

// GET /api/dashboard/stats
router.get('/stats', async (req, res) => {
  try {
    const [totalDonors, bloodRequests, unitsCollected, campsOrganized, inventory, recentRequests, upcomingCamps] = await Promise.all([
      Donor.countDocuments(),
      BloodRequest.countDocuments(),
      BloodInventory.aggregate([{ $group: { _id: null, total: { $sum: '$units' } } }]),
      Camp.countDocuments(),
      BloodInventory.find(),
      BloodRequest.find().sort({ requestedAt: -1 }).limit(4),
      Camp.find({ status: 'Upcoming' }).sort({ date: 1 }).limit(4),
    ]);

    res.json({
      stats: {
        totalDonors,
        bloodRequests,
        unitsCollected: unitsCollected[0]?.total || 0,
        campsOrganized,
      },
      inventory,
      recentRequests,
      upcomingCamps,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/dashboard/donations-over-time
router.get('/donations-over-time', async (req, res) => {
  try {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      d.setHours(0, 0, 0, 0);
      return d;
    });

    const data = await Promise.all(
      last7Days.map(async (day) => {
        const nextDay = new Date(day);
        nextDay.setDate(nextDay.getDate() + 1);
        const count = await Donor.countDocuments({
          registeredAt: { $gte: day, $lt: nextDay }
        });
        return {
          day: day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          donations: count,
        };
      })
    );
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;