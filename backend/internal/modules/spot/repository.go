package spot

import (
	"context"

	"github.com/anglerhub/backend/internal/core"
	"github.com/jackc/pgx/v5/pgxpool"
)

type spotRepo struct {
	db *pgxpool.Pool
}

func NewSpotRepository(db *pgxpool.Pool) core.SpotRepository {
	return &spotRepo{db: db}
}

func (r *spotRepo) Create(ctx context.Context, s *core.Spot) error {
	query := `
		INSERT INTO spots (
			name, slug, description, address, geom, 
			entry_fee, operating_hours, contact, whatsapp, instagram, facebook, tiktok, website, map_url, image_url, categories, rating
		)
		VALUES (
			$1, $2, $3, $4, ST_SetSRID(ST_MakePoint($5, $6), 4326),
			$7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18
		)
		RETURNING id, created_at
	`
	err := r.db.QueryRow(ctx, query,
		s.Name, s.Slug, s.Description, s.Address, s.Longitude, s.Latitude,
		s.EntryFee, s.OperatingHours, s.Contact, s.Whatsapp, s.Instagram, s.Facebook, s.Tiktok, s.Website, s.MapURL, s.ImageURL, s.Categories, s.Rating,
	).Scan(&s.ID, &s.CreatedAt)

	return err
}

func (r *spotRepo) FindBySlug(ctx context.Context, slug string) (*core.Spot, error) {
	// ST_Y mengambil Latitude, ST_X mengambil Longitude
	query := `
		SELECT 
			id, name, slug,
			COALESCE(description, '') as description,
			COALESCE(address, '') as address,
			COALESCE(ST_Y(geom::geometry), 0) as latitude, COALESCE(ST_X(geom::geometry), 0) as longitude,
			COALESCE(entry_fee, 0) as entry_fee,
			COALESCE(operating_hours, '') as operating_hours,
			COALESCE(contact, '') as contact,
			COALESCE(whatsapp, '') as whatsapp,
			COALESCE(instagram, '') as instagram,
			COALESCE(facebook, '') as facebook,
			COALESCE(tiktok, '') as tiktok,
			COALESCE(website, '') as website,
			COALESCE(map_url, '') as map_url,
			COALESCE(image_url, '') as image_url,
			COALESCE(categories, '{}') as categories,
			COALESCE(rating, 4.7) as rating,
			created_at
		FROM spots
		WHERE slug = $1 AND deleted_at IS NULL
	`
	s := &core.Spot{}
	err := r.db.QueryRow(ctx, query, slug).Scan(
		&s.ID, &s.Name, &s.Slug, &s.Description, &s.Address,
		&s.Latitude, &s.Longitude,
		&s.EntryFee, &s.OperatingHours, &s.Contact, &s.Whatsapp, &s.Instagram, &s.Facebook, &s.Tiktok, &s.Website, &s.MapURL, &s.ImageURL, &s.Categories, &s.Rating, &s.CreatedAt,
	)
	return s, err
}

func (r *spotRepo) FindAll(ctx context.Context, limit, offset int) ([]*core.Spot, int, error) {
	query := `
		SELECT id, name, slug, address, ST_Y(geom::geometry), ST_X(geom::geometry), COALESCE(image_url, '') as image_url, categories, COALESCE(rating, 4.7) as rating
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
		if err := rows.Scan(&s.ID, &s.Name, &s.Slug, &s.Address, &s.Latitude, &s.Longitude, &s.ImageURL, &s.Categories, &s.Rating); err != nil {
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
		SELECT id, name, slug, address, ST_Y(geom::geometry), ST_X(geom::geometry), COALESCE(image_url, '') as image_url, categories, COALESCE(rating, 4.7) as rating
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
		if err := rows.Scan(&s.ID, &s.Name, &s.Slug, &s.Address, &s.Latitude, &s.Longitude, &s.ImageURL, &s.Categories, &s.Rating); err != nil {
			return nil, err
		}
		spots = append(spots, s)
	}
	return spots, nil
}

func (r *spotRepo) Update(ctx context.Context, s *core.Spot) error {
	query := `
		UPDATE spots
		SET name = $1, slug = $2, description = $3, address = $4, 
		    geom = ST_SetSRID(ST_MakePoint($5, $6), 4326), entry_fee = $7, 
		    operating_hours = $8, contact = $9, whatsapp = $10, instagram = $11, 
		    facebook = $12, tiktok = $13, website = $14, map_url = $15, image_url = $16, categories = $17, rating = $18, updated_at = NOW()
		WHERE id = $19 AND deleted_at IS NULL
	`
	_, err := r.db.Exec(ctx, query,
		s.Name, s.Slug, s.Description, s.Address, s.Longitude, s.Latitude,
		s.EntryFee, s.OperatingHours, s.Contact, s.Whatsapp, s.Instagram, s.Facebook, s.Tiktok, s.Website, s.MapURL, s.ImageURL, s.Categories, s.Rating, s.ID,
	)
	return err
}

func (r *spotRepo) Delete(ctx context.Context, id string) error {
	query := `UPDATE spots SET deleted_at = NOW() WHERE id = $1`
	_, err := r.db.Exec(ctx, query, id)
	return err
}

func (r *spotRepo) GetSpotFishes(ctx context.Context, spotSlug string) ([]*core.SpotFish, error) {
	query := `
		SELECT sf.fish_id, f.name, f.slug, COALESCE(f.icon_url, '') as fish_icon_url, sf.percentage, sf.avg_weight, sf.max_weight
		FROM spot_fishes sf
		JOIN fishes f ON sf.fish_id = f.id
		JOIN spots s ON sf.spot_id = s.id
		WHERE s.slug = $1 AND f.deleted_at IS NULL
		ORDER BY sf.percentage DESC
	`
	rows, err := r.db.Query(ctx, query, spotSlug)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var result []*core.SpotFish
	for rows.Next() {
		sf := &core.SpotFish{}
		err := rows.Scan(&sf.FishID, &sf.FishName, &sf.FishSlug, &sf.FishIconURL, &sf.Percentage, &sf.AvgWeight, &sf.MaxWeight)
		if err != nil {
			return nil, err
		}
		result = append(result, sf)
	}
	return result, nil
}

func (r *spotRepo) GetSpotBaits(ctx context.Context, spotSlug string) ([]*core.SpotBait, error) {
	query := `
		SELECT sb.bait_id, b.name, b.slug, b.type, COALESCE(b.image_url, '') as bait_image_url, COALESCE(b.icon_url, '') as bait_icon_url, sb.effectiveness_score, sb.notes
		FROM spot_baits sb
		JOIN baits b ON sb.bait_id = b.id
		JOIN spots s ON sb.spot_id = s.id
		WHERE s.slug = $1 AND b.deleted_at IS NULL
		ORDER BY sb.effectiveness_score DESC
	`
	rows, err := r.db.Query(ctx, query, spotSlug)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var result []*core.SpotBait
	for rows.Next() {
		sb := &core.SpotBait{}
		err := rows.Scan(&sb.BaitID, &sb.BaitName, &sb.BaitSlug, &sb.BaitType, &sb.BaitImageURL, &sb.BaitIconURL, &sb.EffectivenessScore, &sb.Notes)
		if err != nil {
			return nil, err
		}
		result = append(result, sb)
	}
	return result, nil
}

func (r *spotRepo) LinkFish(ctx context.Context, spotID, fishID string, percentage int, avgWeight, maxWeight float64) error {
	query := `
		INSERT INTO spot_fishes (spot_id, fish_id, percentage, avg_weight, max_weight)
		VALUES ($1, $2, $3, $4, $5)
		ON CONFLICT (spot_id, fish_id)
		DO UPDATE SET percentage = EXCLUDED.percentage, avg_weight = EXCLUDED.avg_weight, max_weight = EXCLUDED.max_weight
	`
	_, err := r.db.Exec(ctx, query, spotID, fishID, percentage, avgWeight, maxWeight)
	return err
}

func (r *spotRepo) UnlinkFish(ctx context.Context, spotID, fishID string) error {
	query := `DELETE FROM spot_fishes WHERE spot_id = $1 AND fish_id = $2`
	_, err := r.db.Exec(ctx, query, spotID, fishID)
	return err
}

func (r *spotRepo) LinkBait(ctx context.Context, spotID, baitID string, score int, notes string) error {
	query := `
		INSERT INTO spot_baits (spot_id, bait_id, effectiveness_score, notes)
		VALUES ($1, $2, $3, $4)
		ON CONFLICT (spot_id, bait_id)
		DO UPDATE SET effectiveness_score = EXCLUDED.effectiveness_score, notes = EXCLUDED.notes
	`
	_, err := r.db.Exec(ctx, query, spotID, baitID, score, notes)
	return err
}

func (r *spotRepo) UnlinkBait(ctx context.Context, spotID, baitID string) error {
	query := `DELETE FROM spot_baits WHERE spot_id = $1 AND bait_id = $2`
	_, err := r.db.Exec(ctx, query, spotID, baitID)
	return err
}
