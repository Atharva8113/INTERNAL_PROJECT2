import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, GeoJSON, Marker, Rectangle, Circle, Popup, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix default marker icon
import icon from 'leaflet/dist/images/marker-icon.png';
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconUrl: icon,
    iconRetinaUrl: iconRetina,
    shadowUrl: iconShadow,
});

// Placement click handler component
function PlacementHandler({ onMapClick }) {
    useMapEvents({
        click: (e) => {
            onMapClick(e.latlng);
        }
    });
    return null;
}

// Color-coded building style
function getBuildingStyle(feature, selectedId) {
    const typeColors = {
        Academic: '#ef4444',
        Library: '#3b82f6',
        Sports: '#22c55e',
        Dorm: '#eab308',
        Admin: '#a855f7',
        Cafeteria: '#f97316',
        Parking: '#64748b',
        Other: '#06b6d4',
    };

    const type = feature.properties.type;
    const color = typeColors[type] || '#3b82f6';
    const isSelected = selectedId === feature.properties.id;

    return {
        fillColor: color,
        weight: isSelected ? 3 : 1.5,
        opacity: 1,
        color: isSelected ? '#ffffff' : 'rgba(255,255,255,0.5)',
        fillOpacity: isSelected ? 0.75 : 0.5,
    };
}

function createColoredIcon(color) {
    return L.divIcon({
        className: '',
        html: `<div style="
            width: 24px; height: 24px;
            background: ${color};
            border: 3px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 8px rgba(0,0,0,0.4);
        "></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
    });
}

const MapComponent = ({ buildings, userLocations, selectedBuilding, onBuildingClick, isPlacementMode, onMapClick }) => {

    const onEachFeature = (feature, layer) => {
        layer.on({
            click: () => onBuildingClick(feature.properties),
            mouseover: (e) => {
                e.target.setStyle({ weight: 3, fillOpacity: 0.8 });
                e.target.bringToFront();
            },
            mouseout: (e) => {
                e.target.setStyle(getBuildingStyle(feature, selectedBuilding?.id));
            }
        });
        if (feature.properties?.name) {
            layer.bindTooltip(feature.properties.name, {
                permanent: false,
                direction: "center",
            });
        }
    };

    return (
        <div className="map-area">
            {isPlacementMode && (
                <div className="map-placement-overlay">
                    📍 Click on the map to place your location
                </div>
            )}

            <MapContainer
                center={[51.508, -0.105]}
                zoom={14}
                scrollWheelZoom={true}
                style={{ height: "100%", width: "100%" }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* Oracle building polygons */}
                {buildings && (
                    <GeoJSON
                        key={JSON.stringify(selectedBuilding?.id)}
                        data={buildings}
                        style={(feature) => getBuildingStyle(feature, selectedBuilding?.id)}
                        onEachFeature={onEachFeature}
                    />
                )}

                {/* User-created locations */}
                {userLocations.map((loc) => {
                    if (loc.shape === 'marker') {
                        return (
                            <Marker
                                key={loc._id}
                                position={loc.coordinates}
                                icon={createColoredIcon(loc.color)}
                            >
                                <Popup>
                                    <strong>{loc.name}</strong><br />
                                    <span style={{ fontSize: '12px', color: '#666' }}>{loc.buildingType}</span><br />
                                    {loc.description && <span style={{ fontSize: '12px' }}>{loc.description}</span>}
                                </Popup>
                            </Marker>
                        );
                    } else if (loc.shape === 'rectangle') {
                        return (
                            <Rectangle
                                key={loc._id}
                                bounds={loc.coordinates}
                                pathOptions={{ color: loc.color, fillColor: loc.color, fillOpacity: 0.3, weight: 2 }}
                            >
                                <Popup>
                                    <strong>{loc.name}</strong><br />
                                    <span style={{ fontSize: '12px', color: '#666' }}>{loc.buildingType}</span>
                                </Popup>
                            </Rectangle>
                        );
                    } else if (loc.shape === 'circle') {
                        return (
                            <Circle
                                key={loc._id}
                                center={loc.coordinates.center}
                                radius={loc.coordinates.radius}
                                pathOptions={{ color: loc.color, fillColor: loc.color, fillOpacity: 0.3, weight: 2 }}
                            >
                                <Popup>
                                    <strong>{loc.name}</strong><br />
                                    <span style={{ fontSize: '12px', color: '#666' }}>{loc.buildingType}</span>
                                </Popup>
                            </Circle>
                        );
                    }
                    return null;
                })}

                {/* Placement click handler */}
                {isPlacementMode && <PlacementHandler onMapClick={onMapClick} />}
            </MapContainer>

            <div className="map-stats">
                <div className="stat-badge"><strong>{buildings?.features?.length || 0}</strong> Buildings</div>
                <div className="stat-badge"><strong>{userLocations.length}</strong> Locations</div>
            </div>
        </div>
    );
};

export default MapComponent;
