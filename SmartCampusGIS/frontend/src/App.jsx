import { useState, useEffect } from 'react';
import MapComponent from './components/Map';
import EventSidebar from './components/EventSidebar';
import AddLocationForm from './components/AddLocationForm';
import { getBuildings, getEventsByBuilding, getLocations, createLocation, deleteLocation } from './services/api';

function App() {
  const [buildings, setBuildings] = useState(null);
  const [userLocations, setUserLocations] = useState([]);
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Panel state
  const [activeTab, setActiveTab] = useState('add');    // 'add' | 'locations' | 'events'

  // Form/Placement state
  const [isPlacementMode, setIsPlacementMode] = useState(false);
  const [pendingForm, setPendingForm] = useState(null);  // form data waiting for map click
  const [placedCoords, setPlacedCoords] = useState(null);

  // Load buildings + user locations on mount
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [buildingData, locationData] = await Promise.all([
          getBuildings(),
          getLocations()
        ]);
        if (buildingData) setBuildings(buildingData);
        setUserLocations(locationData);
      } catch (error) {
        console.error("Failed to load data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // Handle building polygon click
  const handleBuildingClick = async (buildingProps) => {
    if (isPlacementMode) return; // don't interfere with placement

    setSelectedBuilding(buildingProps);
    setActiveTab('events');

    const buildingEvents = await getEventsByBuilding(buildingProps.id);
    setEvents(buildingEvents);
  };

  // Handle form submission
  const handleFormSubmit = (formData, action) => {
    if (action === 'startPlacement') {
      setPendingForm(formData);
      setPlacedCoords(null);
      setIsPlacementMode(true);
      return;
    }

    // Final save — placedCoords should be set
    if (placedCoords) {
      saveLocation(formData, placedCoords);
    }
  };

  // Handle map click during placement
  const handleMapClick = (latlng) => {
    if (!isPlacementMode || !pendingForm) return;

    let coordinates;
    if (pendingForm.shape === 'marker') {
      coordinates = [latlng.lat, latlng.lng];
    } else if (pendingForm.shape === 'rectangle') {
      // Create a small rectangle around the click point
      const offset = 0.003;
      coordinates = [
        [latlng.lat - offset, latlng.lng - offset],
        [latlng.lat + offset, latlng.lng + offset],
      ];
    } else if (pendingForm.shape === 'circle') {
      coordinates = {
        center: [latlng.lat, latlng.lng],
        radius: 150,  // default radius in meters
      };
    }

    setPlacedCoords(coordinates);
    setIsPlacementMode(false);
  };

  // Save to database
  const saveLocation = async (formData, coords) => {
    try {
      const payload = {
        name: formData.name,
        description: formData.description,
        buildingType: formData.buildingType,
        shape: formData.shape,
        color: formData.color,
        coordinates: coords,
      };

      const saved = await createLocation(payload);
      setUserLocations(prev => [saved, ...prev]);

      // Reset form state
      setPendingForm(null);
      setPlacedCoords(null);
      setIsPlacementMode(false);
      setActiveTab('locations');
    } catch (err) {
      console.error("Save failed:", err);
    }
  };

  // Delete a location
  const handleDeleteLocation = async (id) => {
    try {
      await deleteLocation(id);
      setUserLocations(prev => prev.filter(loc => loc._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // Cancel form
  const handleCancelForm = () => {
    setIsPlacementMode(false);
    setPendingForm(null);
    setPlacedCoords(null);
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <div className="header-brand">
          <div className="header-logo">S</div>
          <h1 className="header-title">Smart Campus <span>GIS</span></h1>
        </div>

        <div className="header-nav">
          <button className={activeTab === 'add' ? 'active' : ''} onClick={() => setActiveTab('add')}>
            + Add Location
          </button>
          <button className={activeTab === 'locations' ? 'active' : ''} onClick={() => setActiveTab('locations')}>
            Saved ({userLocations.length})
          </button>
          <button className={activeTab === 'events' ? 'active' : ''} onClick={() => setActiveTab('events')}>
            Events
          </button>
        </div>

        <div className="header-status">
          <span className="status-dot"></span>
          Oracle + MongoDB Connected
        </div>
      </header>

      {/* Main Layout */}
      <div className="main-content">
        {/* Left Panel */}
        <aside className="left-panel">
          <div className="panel-tabs">
            <button
              className={`panel-tab ${activeTab === 'add' ? 'active' : ''}`}
              onClick={() => setActiveTab('add')}
            >
              ➕ Add
            </button>
            <button
              className={`panel-tab ${activeTab === 'locations' ? 'active' : ''}`}
              onClick={() => setActiveTab('locations')}
            >
              📍 Locations
            </button>
            <button
              className={`panel-tab ${activeTab === 'events' ? 'active' : ''}`}
              onClick={() => setActiveTab('events')}
            >
              📅 Events
            </button>
          </div>

          <div className="panel-content">
            {/* Tab: Add Location */}
            {activeTab === 'add' && (
              <AddLocationForm
                onSubmit={handleFormSubmit}
                onCancel={handleCancelForm}
                isPlacementMode={isPlacementMode}
                placedCoords={placedCoords}
              />
            )}

            {/* Tab: Saved Locations */}
            {activeTab === 'locations' && (
              <div className="locations-list">
                {userLocations.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-state-icon">🗺️</div>
                    <h3>No Saved Locations</h3>
                    <p>Use the "Add" tab to create your first location on the map.</p>
                  </div>
                ) : (
                  userLocations.map((loc) => (
                    <div key={loc._id} className="location-card">
                      <div className="location-card-header">
                        <h4>
                          <span className="location-color-dot" style={{ background: loc.color }}></span>
                          {loc.name}
                        </h4>
                        <button className="btn btn-danger" onClick={() => handleDeleteLocation(loc._id)}>
                          🗑️
                        </button>
                      </div>
                      <div className="location-card-meta">
                        <span className="tag tag-type">{loc.buildingType}</span>
                        <span className="tag tag-shape">{loc.shape}</span>
                      </div>
                      {loc.description && <p>{loc.description}</p>}
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Tab: Building Events */}
            {activeTab === 'events' && (
              selectedBuilding ? (
                <EventSidebar building={selectedBuilding} events={events} />
              ) : (
                <div className="empty-state">
                  <div className="empty-state-icon">🏛️</div>
                  <h3>Select a Building</h3>
                  <p>Click on a building polygon on the map to view its events.</p>
                </div>
              )
            )}
          </div>
        </aside>

        {/* Map */}
        {loading ? (
          <div className="map-area">
            <div className="loading-screen">
              <div className="spinner"></div>
              <span>Loading campus map...</span>
            </div>
          </div>
        ) : (
          <MapComponent
            buildings={buildings}
            userLocations={userLocations}
            selectedBuilding={selectedBuilding}
            onBuildingClick={handleBuildingClick}
            isPlacementMode={isPlacementMode}
            onMapClick={handleMapClick}
          />
        )}
      </div>
    </div>
  );
}

export default App;
