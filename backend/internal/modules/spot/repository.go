package spot

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/anglerhub/backend/internal/core"
)

type spotRepo struct {
	db *pgxpool.Pool
}

func NewSpotRepository(db *pgxpool.Pool) core.SpotRepository {
	return &spotRepo{db: db}
}

func (r *spotRepo) Create(ctx context.Context, s *core.Spot) error {
	// ST_MakePoint menerima parameter (Longitude, Latitude) -> (X, Y)
	query := `
		INSERT INTO spots (
			name, slug, description, address, geom, 
			entry_fee, operating_hours, contact, whatsapp, instagram, facebook, website
		)
		VALUES (
			$1, $2, $3, $4, ST_SetSRID(ST_MakePoint($5, $6), 4326),
			$7, $8, $9, $10, $11, $12, $13
		)
		RETURNING id, created_at
	`
	err := r.db.QueryRow(ctx, query,
		s.Name, s.Slug, s.Description, s.Address, s.Longitude, s.Latitude,
		s.EntryFee, s.OperatingHours, s.Contact, s.Whatsapp, s.Instagram, s.Facebook, s.Website,
	).Scan(&s.ID, &s.CreatedAt)

	return err
}

func (r *spotRepo) FindBySlug(ctx context.Context, slug string) (*core.Spot, error) {
	// ST_Y mengambil Latitude, ST_X mengambil Longitude
	query := `
		SELECT 
			id, name, slug, description, address, 
			ST_Y(geom::geometry) as latitude, ST_X(geom::geometry) as longitude,
			entry_fee, operating_hours, contact, whatsapp, instagram, facebook, website, created_at
		FROM spots
		WHERE slug = $1 AND deleted_at IS NULL
	`
	s := &core.Spot{}
	err := r.db.QueryRow(ctx, query, slug).Scan(
		&s.ID, &s.Name, &s.Slug, &s.Description, &s.Address,
		&s.Latitude, &s.Longitude,
		&s.EntryFee, &s.OperatingHours, &s.Contact, &s.Whatsapp, &s.Instagram, &s.Facebook, &s.Website, &s.CreatedAt,
	)
	return s, err
}

func (r *spotRepo) FindAll(ctx context.Context, limit, offset int) ([]*core.Spot, int, error) {
	query := `
		SELECT id, name, slug, address, ST_Y(geom::geometry), ST_X(geom::geometry)
		FROM spots WHERE deleted_at IS NULL
		ORDER BY created_at DESC LIMIT $1 OFFSET $2
	`
	rows, err := r.db.Query(ctx, query, limit, offset)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()

	var spots []*core.Spot
	for rows.Next() {
		s := &core.Spot{}
		if err := rows.Scan(&s.ID, &s.Name, &s.Slug, &s.Address, &s.Latitude, &s.Longitude); err != nil {
			return nil, 0, err
		}
		spots = append(spots, s)
	}

	var total int
	r.db.QueryRow(ctx, `SELECT COUNT(id) FROM spots WHERE deleted_at IS NULL`).Scan(&total)
	return spots, total, nil
}

func (r *spotRepo) FindNearby(ctx context.Context, lat, lng float64, radiusMeters int) ([]*core.Spot, error) {
	// ST_DWithin menggunakan spatial index GIST untuk mencari radius secara sangat efisien
	query := `
		SELECT id, name, slug, address, ST_Y(geom::geometry), ST_X(geom::geometry)
		FROM spots
		WHERE deleted_at IS NULL 
		AND ST_DWithin(geom::geography, ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography, $3)
	`
	rows, err := r.db.Query(ctx, query, lng, lat, radiusMeters)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var spots []*core.Spot
	for rows.Next() {
		s := &core.Spot{}
		if err := rows.Scan(&s.ID, &s.Name, &s.Slug, &s.Address, &s.Latitude, &s.Longitude); err != nil {
			return nil, err
		}
		spots = append(spots, s)
	}
	return spots, nil
}