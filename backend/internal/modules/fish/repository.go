package fish

import (
	"context"

	"github.com/anglerhub/backend/internal/core"
	"github.com/jackc/pgx/v5/pgxpool"
)

type fishRepo struct {
	db *pgxpool.Pool
}

func NewFishRepository(db *pgxpool.Pool) core.FishRepository {
	return &fishRepo{db: db}
}

func (r *fishRepo) Create(ctx context.Context, f *core.Fish) error {
	query := `
		INSERT INTO fishes (name, slug, scientific_name, description, habitat, water_type, activity_time, difficulty, size, weight, image_url, icon_url)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
		RETURNING id, created_at
	`
	err := r.db.QueryRow(ctx, query,
		f.Name, f.Slug, f.ScientificName, f.Description, f.Habitat,
		f.WaterType, f.ActivityTime, f.Difficulty, f.Size, f.Weight,
		f.ImageURL, f.IconURL,
	).Scan(&f.ID, &f.CreatedAt)
	return err
}

func (r *fishRepo) FindBySlug(ctx context.Context, slug string) (*core.Fish, error) {
	query := `
		SELECT id, name, slug, scientific_name, description, habitat, water_type, activity_time, difficulty, size, weight, image_url, icon_url, created_at
		FROM fishes
		WHERE slug = $1 AND deleted_at IS NULL
	`
	f := &core.Fish{}
	err := r.db.QueryRow(ctx, query, slug).Scan(
		&f.ID, &f.Name, &f.Slug, &f.ScientificName, &f.Description, &f.Habitat,
		&f.WaterType, &f.ActivityTime, &f.Difficulty, &f.Size, &f.Weight,
		&f.ImageURL, &f.IconURL, &f.CreatedAt,
	)
	return f, err
}

func (r *fishRepo) FindAll(ctx context.Context, limit, offset int) ([]*core.Fish, int, error) {
	// Query data
	query := `
		SELECT id, name, slug, scientific_name, water_type, image_url
		FROM fishes
		WHERE deleted_at IS NULL
		ORDER BY created_at DESC
		LIMIT $1 OFFSET $2
	`
	rows, err := r.db.Query(ctx, query, limit, offset)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()

	var fishes []*core.Fish
	for rows.Next() {
		f := &core.Fish{}
		// Scan hanya kolom yang kita ambil di query list (menghemat memory)
		if err := rows.Scan(&f.ID, &f.Name, &f.Slug, &f.ScientificName, &f.WaterType, &f.ImageURL); err != nil {
			return nil, 0, err
		}
		fishes = append(fishes, f)
	}

	// Query total count untuk pagination
	var total int
	err = r.db.QueryRow(ctx, `SELECT COUNT(id) FROM fishes WHERE deleted_at IS NULL`).Scan(&total)

	return fishes, total, err
}

func (r *fishRepo) GetRecommendedBaits(ctx context.Context, fishSlug string) ([]*core.RecommendedBait, error) {
	query := `
		SELECT b.id, b.name, b.slug, b.type, b.image_url, fb.effectiveness_score, fb.notes
		FROM baits b
		JOIN fish_baits fb ON b.id = fb.bait_id
		JOIN fishes f ON f.id = fb.fish_id
		WHERE f.slug = $1 AND b.deleted_at IS NULL
		ORDER BY fb.effectiveness_score DESC
	`
	rows, err := r.db.Query(ctx, query, fishSlug)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var baits []*core.RecommendedBait
	for rows.Next() {
		b := &core.RecommendedBait{}
		err := rows.Scan(
			&b.ID, &b.Name, &b.Slug, &b.Type, &b.ImageURL,
			&b.EffectivenessScore, &b.Notes,
		)
		if err != nil {
			return nil, err
		}
		baits = append(baits, b)
	}
	return baits, nil
}

func (r *fishRepo) LinkBait(ctx context.Context, fishID, baitID string, score int, notes string) error {
	query := `
		INSERT INTO fish_baits (fish_id, bait_id, effectiveness_score, notes)
		VALUES ($1, $2, $3, $4)
		ON CONFLICT (fish_id, bait_id) 
		DO UPDATE SET effectiveness_score = EXCLUDED.effectiveness_score, notes = EXCLUDED.notes
	`
	_, err := r.db.Exec(ctx, query, fishID, baitID, score, notes)
	return err
}

func (r *fishRepo) UnlinkBait(ctx context.Context, fishID, baitID string) error {
	query := `DELETE FROM fish_baits WHERE fish_id = $1 AND bait_id = $2`
	_, err := r.db.Exec(ctx, query, fishID, baitID)
	return err
}

func (r *fishRepo) Update(ctx context.Context, f *core.Fish) error {
	query := `
		UPDATE fishes
		SET name = $1, slug = $2, scientific_name = $3, description = $4, habitat = $5, 
		    water_type = $6, activity_time = $7, difficulty = $8, size = $9, weight = $10, 
		    image_url = $11, icon_url = $12, updated_at = NOW()
		WHERE id = $13 AND deleted_at IS NULL
	`
	_, err := r.db.Exec(ctx, query,
		f.Name, f.Slug, f.ScientificName, f.Description, f.Habitat,
		f.WaterType, f.ActivityTime, f.Difficulty, f.Size, f.Weight,
		f.ImageURL, f.IconURL, f.ID,
	)
	return err
}

func (r *fishRepo) Delete(ctx context.Context, id string) error {
	query := `UPDATE fishes SET deleted_at = NOW() WHERE id = $1`
	_, err := r.db.Exec(ctx, query, id)
	return err
}

