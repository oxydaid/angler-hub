-- +goose Up
-- +goose StatementBegin
ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_url TEXT;
ALTER TABLE spots ADD COLUMN IF NOT EXISTS image_url TEXT;
ALTER TABLE spots ADD COLUMN IF NOT EXISTS categories TEXT[] NOT NULL DEFAULT '{}';
-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
ALTER TABLE users DROP COLUMN IF EXISTS avatar_url;
ALTER TABLE spots DROP COLUMN IF EXISTS image_url;
ALTER TABLE spots DROP COLUMN IF EXISTS categories;
-- +goose StatementEnd
