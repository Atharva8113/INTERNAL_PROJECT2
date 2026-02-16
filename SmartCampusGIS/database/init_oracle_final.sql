-- 1. Drop existing table if it exists
DROP TABLE BUILDINGS;

-- 2. Create BUILDINGS table with spatial geometry column
CREATE TABLE BUILDINGS (
    ID NUMBER PRIMARY KEY,
    NAME VARCHAR2(100),
    TYPE VARCHAR2(50),
    GEOM SDO_GEOMETRY
);

-- 3. Insert specific metadata for SDO_GEOMETRY
INSERT INTO USER_SDO_GEOM_METADATA (
    TABLE_NAME, COLUMN_NAME, DIMINFO, SRID
) VALUES (
    'BUILDINGS', 'GEOM',
    SDO_DIM_ARRAY(
        SDO_DIM_ELEMENT('X', -180, 180, 0.005),
        SDO_DIM_ELEMENT('Y', -90, 90, 0.005)
    ),
    4326 -- WGS 84 SRID
);

-- 4. Create Spatial Index
CREATE INDEX buildings_spatial_idx ON BUILDINGS(GEOM) INDEXTYPE IS MDSYS.SPATIAL_INDEX;

-- 5. Insert Sample Data (Coordinates are approximate for a fictional campus layout)
-- Building 1: Academic (Red)
INSERT INTO BUILDINGS (ID, NAME, TYPE, GEOM) VALUES (
    1, 
    'Academic Block A', 
    'Academic', 
    SDO_GEOMETRY(
        2003, -- 2D Polygon
        4326, -- WGS 84
        NULL, 
        SDO_ELEM_INFO_ARRAY(1, 1003, 1), -- Exterior Polygon Ring
        SDO_ORDINATE_ARRAY(
            -0.09, 51.505, 
            -0.08, 51.505, 
            -0.08, 51.51, 
            -0.09, 51.51, 
            -0.09, 51.505 
        )
    )
);

-- Building 2: Library (Blue)
INSERT INTO BUILDINGS (ID, NAME, TYPE, GEOM) VALUES (
    2, 
    'Central Library', 
    'Library', 
    SDO_GEOMETRY(
        2003, 
        4326, 
        NULL, 
        SDO_ELEM_INFO_ARRAY(1, 1003, 1), 
        SDO_ORDINATE_ARRAY(
            -0.11, 51.515, 
            -0.10, 51.515, 
            -0.10, 51.52, 
            -0.11, 51.52, 
            -0.11, 51.515 
        )
    )
);

-- Building 3: Sports Complex (Green)
INSERT INTO BUILDINGS (ID, NAME, TYPE, GEOM) VALUES (
    3, 
    'Sports Complex', 
    'Sports', 
    SDO_GEOMETRY(
        2003, 
        4326, 
        NULL, 
        SDO_ELEM_INFO_ARRAY(1, 1003, 1), 
        SDO_ORDINATE_ARRAY(
            -0.12, 51.505, 
            -0.11, 51.505, 
            -0.11, 51.51, 
            -0.12, 51.51, 
            -0.12, 51.505 
        )
    )
);

-- Building 4: Dormitory (Yellow/Orange)
INSERT INTO BUILDINGS (ID, NAME, TYPE, GEOM) VALUES (
    4, 
    'Student Dorms', 
    'Dorm', 
    SDO_GEOMETRY(
        2003, 
        4326, 
        NULL, 
        SDO_ELEM_INFO_ARRAY(1, 1003, 1), 
        SDO_ORDINATE_ARRAY(
            -0.10, 51.50, 
            -0.09, 51.50, 
            -0.09, 51.504, 
            -0.10, 51.504, 
            -0.10, 51.50 
        )
    )
);

COMMIT;
