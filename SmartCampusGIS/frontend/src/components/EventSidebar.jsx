import React from 'react';

const EventSidebar = ({ building, events }) => {
    if (!building) return null;

    const typeColors = {
        Academic: '#ef4444',
        Library: '#3b82f6',
        Sports: '#22c55e',
        Dorm: '#eab308',
    };

    return (
        <div className="events-section">
            <div className="building-info-header">
                <span
                    className="location-color-dot"
                    style={{ background: typeColors[building.type] || '#3b82f6' }}
                />
                <h3>{building.name}</h3>
                <span className="tag tag-type">{building.type}</span>
            </div>

            {events && events.length > 0 ? (
                events.map((event) => (
                    <div key={event._id} className="event-card">
                        <h4>{event.title}</h4>
                        <div className="event-meta">
                            📅 {new Date(event.date).toLocaleDateString()} &bull; 🕐 {event.time}
                        </div>
                        <div className="event-desc">{event.description}</div>
                    </div>
                ))
            ) : (
                <div className="empty-state">
                    <div className="empty-state-icon">📭</div>
                    <h3>No Events Scheduled</h3>
                    <p>This building has no upcoming events.</p>
                </div>
            )}
        </div>
    );
};

export default EventSidebar;
