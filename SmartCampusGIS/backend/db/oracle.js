const oracledb = require('oracledb');
require('dotenv').config();

// Enable Thick Client if needed (for older Oracle versions or specific features), 
// but usually Thin Client (default in new versions) is sufficient for basic connectivity.
// oracledb.initOracleClient({ libDir: 'C:\\oracle\\instantclient_21_13' }); // Uncomment and adjust if using Thick Client

const dbConfig = {
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: process.env.ORACLE_CONN_STR // e.g., "localhost/XEPDB1"
};

async function getOracleConnection() {
    try {
        const connection = await oracledb.getConnection(dbConfig);
        return connection;
    } catch (err) {
        console.error('Oracle Connection Error:', err);
        throw err;
    }
}

module.exports = { getOracleConnection };
