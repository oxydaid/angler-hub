-- +goose Up
-- +goose StatementBegin
ALTER TABLE spots ADD COLUMN IF NOT EXISTS map_url VARCHAR(255);
-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
ALTER TABLE spots DROP COLUMN IF EXISTS map_url;
-- +goose StatementEnd
