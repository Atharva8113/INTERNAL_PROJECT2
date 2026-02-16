const mongoose = require('mongoose');

const LocationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        default: ''
    },
    buildingType: {
        type: String,
        enum: ['Academic', 'Library', 'Sports', 'Dorm', 'Admin', 'Cafeteria', 'Parking', 'Other'],
        default: 'Other'
    },
    shape: {
        type: String,
        enum: ['marker', 'rectangle', 'circle'],
        default: 'marker'
    },
    color: {
        type: String,
        default: '#3b82f6'
    },
    // For marker: [lat, lng]
    // For rectangle: [[lat1, lng1], [lat2, lng2]] (bounds)
    // For circle: { center: [lat, lng], radius: Number }
    coordinates: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Location', LocationSchema);
