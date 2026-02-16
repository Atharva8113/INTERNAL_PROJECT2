const oracledb = require('oracledb');
require('dotenv').config();

async function initOracle() {
    let connection;
    try {
        connection = await oracledb.getConnection({
            user: process.env.ORACLE_USER,
            password: process.env.ORACLE_PASSWORD,
            connectString: process.env.ORACLE_CONN_STR
        });
        console.log("Connected to Oracle successfully.");

        // Drop table if exists
        try {
            await connection.execute('DROP TABLE BUILDINGS');
            console.log("Dropped existing BUILDINGS table.");
        } catch (e) {
            // Table does not exist, safe to continue
            console.log("BUILDINGS table does not exist yet, creating...");
        }

        // Create table - store GeoJSON directly as CLOB since Spatial is not enabled
        await connection.execute(`
            CREATE TABLE BUILDINGS (
                ID NUMBER PRIMARY KEY,
                NAME VARCHAR2(100),
                TYPE VARCHAR2(50),
                GEOJSON CLOB
            )
        `);
        console.log("BUILDINGS table created.");

        // Insert sample buildings with GeoJSON polygons
        const buildings = [
            {
                id: 1,
                name: 'Academic Block A',
                type: 'Academic',
                geojson: JSON.stringify({
                    type: "Polygon",
                    coordinates: [[
                        [-0.09, 51.505], [-0.08, 51.505], [-0.08, 51.51], [-0.09, 51.51], [-0.09, 51.505]
                    ]]
                })
            },
            {
                id: 2,
                name: 'Central Library',
                type: 'Library',
                geojson: JSON.stringify({
                    type: "Polygon",
                    coordinates: [[
                        [-0.11, 51.515], [-0.10, 51.515], [-0.10, 51.52], [-0.11, 51.52], [-0.11, 51.515]
                    ]]
                })
            },
            {
                id: 3,
                name: 'Sports Complex',
                type: 'Sports',
                geojson: JSON.stringify({
                    type: "Polygon",
                    coordinates: [[
                        [-0.12, 51.505], [-0.11, 51.505], [-0.11, 51.51], [-0.12, 51.51], [-0.12, 51.505]
                    ]]
                })
            },
            {
                id: 4,
                name: 'Student Dorms',
                type: 'Dorm',
                geojson: JSON.stringify({
                    type: "Polygon",
                    coordinates: [[
                        [-0.10, 51.50], [-0.09, 51.50], [-0.09, 51.504], [-0.10, 51.504], [-0.10, 51.50]
                    ]]
                })
            }
        ];

        for (const b of buildings) {
            await connection.execute(
                `INSERT INTO BUILDINGS (ID, NAME, TYPE, GEOJSON) VALUES (:id, :name, :type, :geojson)`,
                { id: b.id, name: b.name, type: b.type, geojson: b.geojson }
            );
            console.log(`  Inserted: ${b.name}`);
        }

        await connection.commit();
        console.log("\nAll data committed. Oracle setup complete!");

        // Verify
        const result = await connection.execute('SELECT ID, NAME, TYPE FROM BUILDINGS');
        console.log("\nVerification - Buildings in DB:");
        result.rows.forEach(row => console.log(`  ID: ${row[0]}, Name: ${row[1]}, Type: ${row[2]}`));

    } catch (err) {
        console.error("Error:", err.message);
    } finally {
        if (connection) await connection.close();
    }
}

initOracle();
