# Smart Campus GIS Project Report

## Section 1: Abstract
The Smart Campus GIS Management System is a comprehensive web-based platform designed to enhance the management and visualization of campus infrastructure and events. Integrating robust technologies such as React, Leaflet, Node.js, Oracle Spatial, and MongoDB, the system provides an interactive map interface for navigating campus buildings and accessing real-time event information. This solution addresses the critical need for efficient spatial data management and improves the overall campus experience for students, faculty, and administrators.

## Section 2: Problem Statement
Managing a large campus involves complex logistical challenges, including:
- **Difficulty in Navigation:** New students and visitors often struggle to locate specific buildings or facilities.
- **Fragmented Event Information:** Events are often advertised through disparate channels, leading to low attendance and awareness.
- **Lack of Spatial Visualization:** Administrators lack a unified visual tool to assess infrastructure distribution and usage.

**Solution:** An interactive GIS-based dashboard that centralizes building location data and event schedules, accessible via a user-friendly web interface.

## Section 3: Objectives
1.  **Interactive Mapping:** Develop a responsive map displaying campus buildings as accurate polygonal geometries.
2.  **Spatial Data Integration:** Utilize Oracle Spatial (SDO_GEOMETRY) to store and query complex spatial data structures.
3.  **Event Management:** Implement a MongoDB database to handle dynamic event metadata efficiently.
4.  **User Interaction:** Enable intuitive "click-to-identify" functionality for retrieving building-specific details.
5.  **Scalability:** Design a modular architecture supporting future expansions like indoor navigation and real-time occupancy.

## Section 4: System Architecture
The system follows a modern 3-tier architecture:

### 1. Presentation Layer (Frontend)
-   **Framework:** React (Vite)
-   **Mapping Library:** Leaflet.js
-   **Styling:** Tailwind CSS
-   **Function:** Renders the map, handles user interactions, and displays event data sidebars.

### 2. Application Layer (Backend)
-   **Runtime:** Node.js
-   **Framework:** Express.js
-   **API:** RESTful endpoints (`/api/map`, `/api/events`)
-   **Logic:** Handles coordinate transformation (GeoJSON), business logic, and database connectivity.

### 3. Data Layer
-   **Spatial Database:** Oracle Database (Store: Buildings, Tables: `BUILDINGS`, Type: `SDO_GEOMETRY`)
-   **Metadata Database:** MongoDB (Store: Events, Collection: `events`)

## Section 5: Database Design

### Oracle Database Schema
**Table:** `BUILDINGS`
```sql
CREATE TABLE BUILDINGS (
    ID NUMBER PRIMARY KEY,
    NAME VARCHAR2(100),
    TYPE VARCHAR2(50),
    GEOM SDO_GEOMETRY
);
```
*(Screenshot placeholder: Oracle SQL Developer view of BUILDINGS table)*

### MongoDB Schema
**Collection:** `events`
```javascript
const EventSchema = new mongoose.Schema({
  title: String,
  date: Date,
  building_id: Number,
  description: String,
  time: String
});
```
*(Screenshot placeholder: MongoDB Compass view of events collection)*

## Section 6: Backend Implementation
The backend is built with Express.js to ensure high performance and scalability.
-   **Oracle Connection:** Uses the `node-oracledb` library for efficient connection pooling.
-   **MongoDB Connection:** Uses `Mongoose` for object modeling.
-   **API Endpoints:**
    -   `GET /api/map`: Queries Oracle to retrieve building geometries and converts them to GeoJSON format.
    -   `GET /api/events/:buildingId`: Queries MongoDB for events linked to the specific building ID.

## Section 7: Frontend Implementation
The frontend leverages React for component-based architecture.
-   **Map Component:** Initializes the Leaflet map and renders GeoJSON layers.
-   **Interaction:** `onEachFeature` allows binding click events to building polygons.
-   **State Management:** React Hooks (`useState`, `useEffect`) manage the selected building and event data.
-   **Sidebar:** A dynamic slide-over panel displays event details fetched from the backend.

## Section 8: GIS Features Implemented
1.  **Polygon Visualization:** Accurate rendering of building footprints using Oracle SDO_GEOMETRY.
2.  **Spatial Indexing:** Efficient querying of spatial data.
3.  **Interactive Selection:** Highlighting buildings upon selection.
4.  **Attribute Association:** Linking spatial features (buildings) with non-spatial attributes (events).
5.  **Layer Control:** Toggling between different map views or layers.

## Section 9: Advantages
-   **Centralized Information:** A single source of truth for location and event data.
-   **Enhanced User Experience:** Visual navigation is intuitive and faster than text lists.
-   **Operational Efficiency:** Streamlines event scheduling and conflict resolution.
-   **Scalability:** The decoupled architecture allows independent scaling of frontend and backend.

## Section 10: Limitations
-   **Static Data:** Building layouts are static; real-time occupancy is not currently tracked.
-   **Scope:** Limited to the campus boundary defined in the database.
-   **Installation:** Requires setup of local Oracle and MongoDB environments.

## Section 11: Future Scope
1.  **Real-time Tracking:** Integration with IoT sensors for room occupancy.
2.  **Mobile Application:** Native mobile version for on-the-go access.
3.  **Indoor Navigation:** Detailed floor plans and routing within buildings.
4.  **Analytics:** Heatmaps showing popular event locations and times.

## Section 12: Conclusion
The Smart Campus GIS Management System successfully demonstrates the power of integrating spatial and non-spatial databases to solve real-world campus challenges. By providing an interactive and informative platform, it lays the groundwork for a fully connected, smart campus environment.
