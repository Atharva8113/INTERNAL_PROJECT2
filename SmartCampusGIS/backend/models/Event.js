const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    building_id: {
        type: Number,  // Corresponds to Oracle ID
        required: true
    },
    description: String,
    time: String
});

module.exports = mongoose.model('Event', EventSchema);
