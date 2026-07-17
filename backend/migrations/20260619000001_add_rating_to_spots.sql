-- +goose Up
ALTER TABLE spots
ADD COLUMN rating NUMERIC(3,1) DEFAULT 4.7;

-- +goose Down
ALTER TABLE spots
DROP COLUMN rating;
