-- +goose Up
-- +goose StatementBegin

-- Tabel Baits
CREATE TABLE baits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    slug VARCHAR(150) NOT NULL UNIQUE,
    type VARCHAR(100), -- pelet, lumut, cacing, lure-minnow, dll
    description TEXT,
    usage_method TEXT,
    image_url TEXT,
    icon_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_baits_slug ON baits(slug) WHERE deleted_at IS NULL;

-- Trigger updated_at untuk baits
CREATE TRIGGER update_baits_modtime
    BEFORE UPDATE ON baits
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Tabel Pivot: Fish <-> Bait
-- Tabel ini tidak butuh Soft Delete (deleted_at) karena sifatnya relasional murni.
CREATE TABLE fish_baits (
    fish_id UUID REFERENCES fishes(id) ON DELETE CASCADE,
    bait_id UUID REFERENCES baits(id) ON DELETE CASCADE,
    effectiveness_score INT DEFAULT 0, -- Opsional: seberapa ampuh umpan ini (1-100)
    notes TEXT, -- Opsional: catatan spesifik (misal: "Gunakan saat malam hari")
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (fish_id, bait_id) -- Composite Primary Key
);

-- Indeks untuk mempercepat pencarian "Umpan apa saja untuk ikan X?" atau sebaliknya
CREATE INDEX idx_fish_baits_bait_id ON fish_baits(bait_id);

-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TABLE IF EXISTS fish_baits;
DROP TRIGGER IF EXISTS update_baits_modtime ON baits;
DROP TABLE IF EXISTS baits;
-- +goose StatementEnd