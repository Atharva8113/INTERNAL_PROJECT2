# Database Setup Guide

## 1. Oracle Database (Spatial Data)

### Prerequisites
-   Oracle Database 19c or 21c (XE is sufficient).
-   SQL Developer or SQLPlus installed.

### Steps
1.  **Connect to Oracle:**
    Open SQL Developer and connect as a user with `RESOURCE` and `CONNECT` privileges (e.g., `SYSTEM` or a dedicated user).

2.  **Execute Initialization Script:**
    Open the file `database/init_oracle_final.sql`.
    Run the entire script (F5). This will:
    -   Create the `BUILDINGS` table.
    -   Insert sample spatial data (Polygons).
    -   Create the spatial index.

3.  **Verify Data:**
    Run: `SELECT COUNT(*) FROM BUILDINGS;` -> Should return 4.

## 2. MongoDB (Event Data)

### Prerequisites
-   MongoDB installed locally or a free Atlas Cluster account.

### Steps
1.  **Configure Connection:**
    Edit `backend/.env` file:
    ```env
    MONGO_URI=mongodb://localhost:27017/smartcampus
    ```
    (Replace with your connection string if different).

2.  **Seed Data:**
    Open a terminal in the `backend` folder:
    ```bash
    node seed.js
    ```
    You should see: `Database Seeded Successfully!`

## 3. Environment Variables
Ensure `backend/.env` is fully configured:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/smartcampus
ORACLE_USER=system
ORACLE_PASSWORD=your_password
ORACLE_CONN_STR=localhost/XEPDB1
```
