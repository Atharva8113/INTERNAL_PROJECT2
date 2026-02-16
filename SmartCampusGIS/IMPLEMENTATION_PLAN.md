# Smart Campus GIS - Implementation Plan

## Project Overview
A web-based Smart Campus GIS Management System featuring an interactive campus map (Oracle Spatial) and event management (MongoDB).

## Task Breakdown

### Phase 1: Setup & Project Scaffolding
- [ ] Create project directories (`backend`, `frontend`, `database`, `docs`)
- [ ] Initialize Node.js backend (`package.json`)
- [ ] Initialize React frontend (`vite`)
- [ ] Configure Tailwind CSS
- [ ] Set up environment variables (`.env`)

### Phase 2: Database Layer
- [ ] Create Oracle Database Script (`init_oracle_final.sql`)
    - [ ] `BUILDINGS` table definition with `SDO_GEOMETRY`
    - [ ] Spatial index creation
    - [ ] Sample data insertion (4-5 buildings)
- [ ] Create MongoDB Seed Script (`seed.js`)
    - [ ] Sample events data linked to buildings

### Phase 3: Backend Implementation (Node.js/Express)
- [ ] `server.js`: Main entry point
- [ ] `db/oracle.js`: OracleDB connection logic
- [ ] `db/mongo.js`: Mongoose connection logic
- [ ] `models/Event.js`: Mongoose Schema for Events
- [ ] `routes/map.js`: API endpoint for fetching building geometry
- [ ] `routes/events.js`: API endpoint for fetching events by building ID

### Phase 4: Frontend Implementation (React/Leaflet)
- [ ] `src/App.jsx`: Main application container
- [ ] `src/components/Map.jsx`: Leaflet map integration
    - [ ] Render `GeoJSON` from Oracle data
    - [ ] Handle polygon clicks
- [ ] `src/components/EventSidebar.jsx`: Dynamic sidebar for event details
- [ ] `src/services/api.js`: Axios service for backend communication

### Phase 5: Testing & Documentation
- [ ] Write `README.md` (Setup instructions)
- [ ] Write `SETUP_GUIDE.md` (Database installation steps)
- [ ] Write `PROJECT_REPORT.md` (Comprehensive documentation for PDF conversion)
- [ ] Create `start_project.bat` script
- [ ] Verify complete system functionality

## Database Logical Models

### Oracle Database (Spatial Data)
**Table: BUILDINGS**
| Column | Type | Description |
| :--- | :--- | :--- |
| `ID` | `NUMBER` | Primary Key |
| `NAME` | `VARCHAR2(100)` | Building Name (e.g., "Library") |
| `TYPE` | `VARCHAR2(50)` | Type (Academic, Dorm, Sports) |
| `GEOM` | `SDO_GEOMETRY` | Spatial Polygon Data |

### MongoDB (Event Data)
**Collection: events**
```json
{
  "_id": "ObjectId",
  "title": "String",
  "date": "Date",
  "building_id": "Number (Ref: Oracle ID)",
  "description": "String",
  "time": "String"
}
```
