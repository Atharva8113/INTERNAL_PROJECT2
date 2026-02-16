import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Building polygons from Oracle
export const getBuildings = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/map`);
        return response.data;
    } catch (error) {
        console.error("Error fetching building data:", error);
        return null;
    }
};

// Events from MongoDB
export const getEventsByBuilding = async (buildingId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/events/${buildingId}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching events for building ${buildingId}:`, error);
        return [];
    }
};

// User-created locations from MongoDB
export const getLocations = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/locations`);
        return response.data;
    } catch (error) {
        console.error("Error fetching locations:", error);
        return [];
    }
};

export const createLocation = async (locationData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/locations`, locationData);
        return response.data;
    } catch (error) {
        console.error("Error creating location:", error);
        throw error;
    }
};

export const deleteLocation = async (id) => {
    try {
        const response = await axios.delete(`${API_BASE_URL}/locations/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error deleting location:", error);
        throw error;
    }
};
