const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// Get events for specific building
router.get('/:buildingId', async (req, res) => {
    try {
        const events = await Event.find({ building_id: req.params.buildingId });
        res.json(events);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
