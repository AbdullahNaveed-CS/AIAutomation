-- Pakistan Flood Decision System: PostgreSQL + PostGIS
CREATE EXTENSION IF NOT EXISTS postgis;
CREATE TABLE IF NOT EXISTS areas(id text PRIMARY KEY, district text NOT NULL, name text NOT NULL, name_ur text, people integer, geom geometry(MultiPolygon, 4326));
CREATE TABLE IF NOT EXISTS grid_cells(district text, id integer, area_id text REFERENCES areas, height real, river_km real, people real, farm_acres real, geom geometry(Polygon, 4326), PRIMARY KEY(district, id));
CREATE TABLE IF NOT EXISTS river_points(id serial PRIMARY KEY, district text NOT NULL, name text, geom geometry(Point, 4326), UNIQUE(district, name));
CREATE TABLE IF NOT EXISTS river_flow(point_id integer REFERENCES river_points, day date, flow real, low real, high real, is_forecast boolean, PRIMARY KEY(point_id, day, is_forecast));
CREATE TABLE IF NOT EXISTS rainfall(point_id integer REFERENCES river_points, day date, mm real, is_forecast boolean, PRIMARY KEY(point_id, day, is_forecast));
CREATE TABLE IF NOT EXISTS flood_history(district text, cell_id integer, day date, flooded boolean, PRIMARY KEY(district, cell_id, day));
CREATE TABLE IF NOT EXISTS villages(district text, id integer, name text, name_ur text, area_id text REFERENCES areas, geom geometry(Point, 4326), PRIMARY KEY(district, id));
CREATE TABLE IF NOT EXISTS roads(district text, id integer, from_village integer, to_village integer, km real, is_main boolean, has_bridge boolean, flooded boolean, geom geometry(LineString, 4326), PRIMARY KEY(district, id));
CREATE TABLE IF NOT EXISTS facilities(district text, id integer, kind text, name text, places integer, state text, geom geometry(Point, 4326), PRIMARY KEY(district, id));
CREATE TABLE IF NOT EXISTS risk_results(district text, cell_id integer, day date, chance real, low real, high real, PRIMARY KEY(district, cell_id, day));
CREATE TABLE IF NOT EXISTS impact_results(district text, village_id integer, run_day date, people_at_risk integer, low integer, high integer, farm_acres integer, cut_off boolean, need real, PRIMARY KEY(district, village_id, run_day));
CREATE INDEX IF NOT EXISTS grid_cells_geom ON grid_cells USING gist(geom);
CREATE INDEX IF NOT EXISTS roads_geom ON roads USING gist(geom);
