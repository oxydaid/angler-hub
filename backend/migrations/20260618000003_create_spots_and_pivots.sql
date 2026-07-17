-- +goose Up
-- +goose StatementBegin

-- 1. Pastikan ekstensi PostGIS aktif
CREATE EXTENSION IF NOT EXISTS postgis;

-- 2. Tabel Utama Spots
CREATE TABLE spots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    slug VARCHAR(150) NOT NULL UNIQUE,
    description TEXT,
    address TEXT,
    -- SRID 4326 adalah standar WGS 84 (format GPS yang dipakai Google Maps)
    geom GEOMETRY(Point, 4326), 
    entry_fee DECIMAL(10,2),
    operating_hours VARCHAR(100),
    contact VARCHAR(50),
    whatsapp VARCHAR(50),
    instagram VARCHAR(50),
    facebook VARCHAR(50),
    tiktok VARCHAR(50),
    website VARCHAR(150),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP WITH TIME ZONE
);

-- Indeks GIST sangat krusial untuk performa pencarian peta 2D
CREATE INDEX idx_spots_geom ON spots USING GIST(geom);
CREATE INDEX idx_spots_slug ON spots(slug) WHERE deleted_at IS NULL;

-- 3. Pivot: Spot <-> Fish (Ikan apa saja yang ada di spot ini?)
CREATE TABLE spot_fishes (
    spot_id UUID REFERENCES spots(id) ON DELETE CASCADE,
    fish_id UUID REFERENCES fishes(id) ON DELETE CASCADE,
    percentage INT, -- Populasi ikan (misal: 80%)
    avg_weight DECIMAL(5,2), -- Berat rata-rata (kg)
    max_weight DECIMAL(5,2), -- Berat maksimal (kg)
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (spot_id, fish_id)
);

-- 4. Pivot: Spot <-> Bait (Umpan apa yang ampuh di spot ini?)
CREATE TABLE spot_baits (
    spot_id UUID REFERENCES spots(id) ON DELETE CASCADE,
    bait_id UUID REFERENCES baits(id) ON DELETE CASCADE,
    effectiveness_score INT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (spot_id, bait_id)
);

-- Trigger
CREATE TRIGGER update_spots_modtime
    BEFORE UPDATE ON spots
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TABLE IF EXISTS spot_baits;
DROP TABLE IF EXISTS spot_fishes;
DROP TRIGGER IF EXISTS update_spots_modtime ON spots;
DROP TABLE IF EXISTS spots;
-- +goose StatementEnd