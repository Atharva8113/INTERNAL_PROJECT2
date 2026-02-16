const mongoose = require('mongoose');
const Event = require('./models/Event');
require('dotenv').config();

const events = [
    {
        title: "Data Science Workshop",
        date: new Date("2024-03-15"),
        building_id: 1, // Academic Block A
        description: "Learn ML basics with Python.",
        time: "2:00 PM"
    },
    {
        title: "Library Orientation",
        date: new Date("2024-03-16"),
        building_id: 2, // Central Library
        description: "Tour of the new digital archives.",
        time: "10:00 AM"
    },
    {
        title: "Inter-House Football",
        date: new Date("2024-03-20"),
        building_id: 3, // Sports Complex
        description: "Final match between Red and Blue houses.",
        time: "4:00 PM"
    },
    {
        title: "Dorm Night",
        date: new Date("2024-03-18"),
        building_id: 4, // Student Dorms
        description: "Pizza and movie night for residents.",
        time: "8:00 PM"
    },
    {
        title: "Advanced AI Seminar",
        date: new Date("2024-03-22"),
        building_id: 1, // Academic Block A
        description: "Guest lecture on Generative AI.",
        time: "11:00 AM"
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for seeding...");

        await Event.deleteMany({}); // Clear existing events
        await Event.insertMany(events);
        console.log("Database Seeded Successfully!");

    } catch (err) {
        console.log(err);
    } finally {
        mongoose.connection.close();
    }
};

seedDB();
