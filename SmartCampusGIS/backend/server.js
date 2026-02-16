require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectMongo = require('./db/mongo');
const mapRoutes = require('./routes/map');
const eventRoutes = require('./routes/events');
const locationRoutes = require('./routes/locations');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/map', mapRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/locations', locationRoutes);

// Database Connection
connectMongo();

app.get('/', (req, res) => {
    res.send('Smart Campus GIS API is running');
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
