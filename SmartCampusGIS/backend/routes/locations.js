const express = require('express');
const router = express.Router();
const Location = require('../models/Location');

// GET all user-created locations
router.get('/', async (req, res) => {
    try {
        const locations = await Location.find().sort({ createdAt: -1 });
        res.json(locations);
    } catch (err) {
        console.error('Error fetching locations:', err.message);
        res.status(500).json({ error: 'Failed to fetch locations' });
    }
});

// POST create a new location
router.post('/', async (req, res) => {
    try {
        const { name, description, buildingType, shape, color, coordinates } = req.body;

        if (!name || !coordinates) {
            return res.status(400).json({ error: 'Name and coordinates are required' });
        }

        const location = new Location({
            name,
            description,
            buildingType,
            shape,
            color,
            coordinates
        });

        const saved = await location.save();
        console.log(`📍 New location saved: ${saved.name} (${saved.shape})`);
        res.status(201).json(saved);
    } catch (err) {
        console.error('Error saving location:', err.message);
        res.status(500).json({ error: 'Failed to save location' });
    }
});

// DELETE a location by ID
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Location.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: 'Location not found' });
        }
        console.log(`🗑️ Location deleted: ${deleted.name}`);
        res.json({ message: 'Location deleted', id: req.params.id });
    } catch (err) {
        console.error('Error deleting location:', err.message);
        res.status(500).json({ error: 'Failed to delete location' });
    }
});

module.exports = router;
