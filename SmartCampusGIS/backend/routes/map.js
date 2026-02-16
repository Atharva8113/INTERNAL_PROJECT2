const express = require('express');
const router = express.Router();
const oracledb = require('oracledb');
const { getOracleConnection } = require('../db/oracle');

// Mock Data for Fallback (used if Oracle is unavailable)
const MOCK_BUILDINGS = {
    type: "FeatureCollection",
    features: [
        {
            type: "Feature",
            properties: { id: 1, name: "Academic Block A", type: "Academic" },
            geometry: {
                type: "Polygon",
                coordinates: [[
                    [-0.09, 51.505], [-0.08, 51.505], [-0.08, 51.51], [-0.09, 51.51], [-0.09, 51.505]
                ]]
            }
        },
        {
            type: "Feature",
            properties: { id: 2, name: "Central Library", type: "Library" },
            geometry: {
                type: "Polygon",
                coordinates: [[
                    [-0.11, 51.515], [-0.10, 51.515], [-0.10, 51.52], [-0.11, 51.52], [-0.11, 51.515]
                ]]
            }
        },
        {
            type: "Feature",
            properties: { id: 3, name: "Sports Complex", type: "Sports" },
            geometry: {
                type: "Polygon",
                coordinates: [[
                    [-0.12, 51.505], [-0.11, 51.505], [-0.11, 51.51], [-0.12, 51.51], [-0.12, 51.505]
                ]]
            }
        },
        {
            type: "Feature",
            properties: { id: 4, name: "Student Dorms", type: "Dorm" },
            geometry: {
                type: "Polygon",
                coordinates: [[
                    [-0.10, 51.50], [-0.09, 51.50], [-0.09, 51.504], [-0.10, 51.504], [-0.10, 51.50]
                ]]
            }
        }
    ]
};

router.get('/', async (req, res) => {
    let connection;
    try {
        connection = await getOracleConnection();

        // Read GEOJSON CLOB column directly (no SDO_GEOMETRY needed)
        const result = await connection.execute(
            `SELECT ID, NAME, TYPE, GEOJSON FROM BUILDINGS`,
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT, fetchInfo: { "GEOJSON": { type: oracledb.STRING } } }
        );

        const features = result.rows.map(row => {
            let geometry;
            try {
                geometry = JSON.parse(row.GEOJSON);
            } catch (e) {
                console.error("Error parsing GeoJSON for building", row.ID, ":", e.message);
                geometry = null;
            }

            return {
                type: "Feature",
                properties: {
                    id: row.ID,
                    name: row.NAME,
                    type: row.TYPE
                },
                geometry: geometry
            };
        });

        console.log(`✅ Served ${features.length} buildings from Oracle Database`);
        res.json({
            type: "FeatureCollection",
            features: features
        });

    } catch (err) {
        console.warn("---------------------------------------------------");
        console.warn("⚠️  ORACLE UNAVAILABLE - SERVING MOCK DATA");
        console.warn(`   Error: ${err.message}`);
        console.warn("---------------------------------------------------");
        res.json(MOCK_BUILDINGS);
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
});

module.exports = router;
