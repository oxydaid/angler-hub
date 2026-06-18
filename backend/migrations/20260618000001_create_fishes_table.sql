-- +goose Up
-- +goose StatementBegin
CREATE TABLE fishes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    slug VARCHAR(150) NOT NULL UNIQUE,
    scientific_name VARCHAR(150),
    description TEXT,
    habitat VARCHAR(100),
    water_type VARCHAR(50), -- air-tawar, air-laut, payau
    activity_time VARCHAR(50), -- diurnal, nocturnal
    difficulty VARCHAR(50), -- easy, medium, hard
    size VARCHAR(100),
    weight VARCHAR(100),
    image_url TEXT,
    icon_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_fishes_slug ON fishes(slug) WHERE deleted_at IS NULL;
CREATE INDEX idx_fishes_water_type ON fishes(water_type) WHERE deleted_at IS NULL;

CREATE TRIGGER update_fishes_modtime
    BEFORE UPDATE ON fishes
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TRIGGER IF EXISTS update_fishes_modtime ON fishes;
DROP TABLE IF EXISTS fishes;
-- +goose StatementEnd