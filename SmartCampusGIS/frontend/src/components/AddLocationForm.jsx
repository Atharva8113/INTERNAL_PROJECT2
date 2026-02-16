import React, { useState } from 'react';

const AddLocationForm = ({ onSubmit, onCancel, isPlacementMode, placedCoords }) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        buildingType: 'Other',
        shape: 'marker',
        color: '#3b82f6',
    });

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name.trim()) return;
        onSubmit(formData);
    };

    const isFormValid = formData.name.trim().length > 0;

    return (
        <form className="form-section" onSubmit={handleSubmit}>
            <div className="form-title">
                📍 Add New Location
            </div>

            <div className="form-group">
                <label>Name *</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. New Research Lab"
                    required
                />
            </div>

            <div className="form-group">
                <label>Description</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Brief description of this location..."
                    rows={2}
                />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label>Type</label>
                    <select name="buildingType" value={formData.buildingType} onChange={handleChange}>
                        <option value="Academic">Academic</option>
                        <option value="Library">Library</option>
                        <option value="Sports">Sports</option>
                        <option value="Dorm">Dorm</option>
                        <option value="Admin">Admin</option>
                        <option value="Cafeteria">Cafeteria</option>
                        <option value="Parking">Parking</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Shape</label>
                    <select name="shape" value={formData.shape} onChange={handleChange}>
                        <option value="marker">📍 Marker</option>
                        <option value="rectangle">⬜ Rectangle</option>
                        <option value="circle">⭕ Circle</option>
                    </select>
                </div>
            </div>

            <div className="form-group">
                <label>Color</label>
                <div className="color-input-wrapper">
                    <input
                        type="color"
                        name="color"
                        value={formData.color}
                        onChange={handleChange}
                    />
                    <span className="color-label">{formData.color}</span>
                </div>
            </div>

            {!isPlacementMode && !placedCoords && (
                <div className="form-instructions">
                    💡 Fill in the details above, then click <strong>"Place on Map"</strong> to switch to placement mode. Click on the map to set the location.
                </div>
            )}

            {isPlacementMode && (
                <div className="form-instructions active">
                    ✅ <strong>Placement mode active!</strong> Click anywhere on the map to place your {formData.shape}.
                </div>
            )}

            {placedCoords && (
                <div className="form-instructions active">
                    ✅ Location placed! Click <strong>"Save Location"</strong> to persist it.
                </div>
            )}

            <div className="form-actions">
                {!isPlacementMode && !placedCoords && (
                    <button type="button" className="btn btn-primary" disabled={!isFormValid} onClick={() => onSubmit(formData, 'startPlacement')}>
                        📍 Place on Map
                    </button>
                )}
                {placedCoords && (
                    <button type="submit" className="btn btn-primary">
                        💾 Save Location
                    </button>
                )}
                <button type="button" className="btn btn-cancel" onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </form>
    );
};

export default AddLocationForm;
