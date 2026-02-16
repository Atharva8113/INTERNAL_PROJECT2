# Smart Campus GIS

A comprehensive web-based platform for managing campus infrastructure and events using interactive maps.

## Tech Stack
-   **Frontend:** React, Leaflet, Tailwind CSS (Vite)
-   **Backend:** Node.js, Express
-   **Database (Spatial):** Oracle Database (Spatial Features)
-   **Database (Events):** MongoDB

## Prerequisites
-   Node.js (v18+)
-   Oracle Database (XE or Enterprise) with Spatial enabled
-   MongoDB (Local or Atlas)

## Quick Start

1.  **Clone the repository** (if applicable) or navigate to the project folder.

2.  **Install Dependencies:**
    ```bash
    # Backend
    cd backend
    npm install
    
    # Frontend
    cd ../frontend
    npm install
    ```

3.  **Database Setup:**
    -   Run `database/init_oracle_final.sql` in your Oracle Database.
    -   Update `.env` in `backend/` with your credentials.
    -   Run `node seed.js` in `backend/` to populate MongoDB events.

4.  **Run the Application:**
    -   **Windows:** Double-click `start_project.bat`.
    -   **Manual:**
        -   Start Backend: `cd backend && npm start`
        -   Start Frontend: `cd frontend && npm run dev`

## Features
-   Interactive Campus Map
-   Building Information Display
-   Event Management linked to buildings
-   Real-time spatial queries

## License
MIT
