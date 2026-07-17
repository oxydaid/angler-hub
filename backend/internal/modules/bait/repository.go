package bait

import (
	"context"
	"github.com/anglerhub/backend/internal/core"
	"github.com/jackc/pgx/v5/pgxpool"
)

type baitRepo struct {
	db *pgxpool.Pool
}

func NewBaitRepository(db *pgxpool.Pool) core.BaitRepository {
	return &baitRepo{db: db}
}

func (r *baitRepo) Create(ctx context.Context, b *core.Bait) error {
	query := `
		INSERT INTO baits (name, slug, type, description, usage_method, image_url, icon_url)
		VALUES ($1, $2, $3, $4, $5, $6, $7)
		RETURNING id, created_at
	`
	return r.db.QueryRow(ctx, query,
		b.Name, b.Slug, b.Type, b.Description, b.UsageMethod, b.ImageURL, b.IconURL,
	).Scan(&b.ID, &b.CreatedAt)
}

func (r *baitRepo) FindBySlug(ctx context.Context, slug string) (*core.Bait, error) {
	query := `SELECT id, name, slug, type, description, usage_method, image_url, icon_url, created_at FROM baits WHERE slug = $1 AND deleted_at IS NULL`
	b := &core.Bait{}
	err := r.db.QueryRow(ctx, query, slug).Scan(
		&b.ID, &b.Name, &b.Slug, &b.Type, &b.Description, &b.UsageMethod, &b.ImageURL, &b.IconURL, &b.CreatedAt,
	)
	return b, err
}

func (r *baitRepo) FindAll(ctx context.Context, limit, offset int) ([]*core.Bait, int, error) {
	query := `SELECT id, name, slug, type, image_url FROM baits WHERE deleted_at IS NULL ORDER BY created_at DESC LIMIT $1 OFFSET $2`
	rows, err := r.db.Query(ctx, query, limit, offset)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()

	var baits []*core.Bait
	for rows.Next() {
		b := &core.Bait{}
		if err := rows.Scan(&b.ID, &b.Name, &b.Slug, &b.Type, &b.ImageURL); err != nil {
			return nil, 0, err
		}
		baits = append(baits, b)
	}

	var total int
	err = r.db.QueryRow(ctx, `SELECT COUNT(id) FROM baits WHERE deleted_at IS NULL`).Scan(&total)
	return baits, total, err
}

func (r *baitRepo) GetRecommendedFishes(ctx context.Context, baitSlug string) ([]*core.RecommendedFish, error) {
	query := `
		SELECT f.id, f.name, f.slug, f.scientific_name, f.image_url, fb.effectiveness_score, fb.notes
		FROM fishes f
		JOIN fish_baits fb ON f.id = fb.fish_id
		JOIN baits b ON b.id = fb.bait_id
		WHERE b.slug = $1 AND f.deleted_at IS NULL
		ORDER BY fb.effectiveness_score DESC
	`
	rows, err := r.db.Query(ctx, query, baitSlug)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var fishes []*core.RecommendedFish
	for rows.Next() {
		f := &core.RecommendedFish{}
		err := rows.Scan(
			&f.ID, &f.Name, &f.Slug, &f.ScientificName, &f.ImageURL,
			&f.EffectivenessScore, &f.Notes,
		)
		if err != nil {
			return nil, err
		}
		fishes = append(fishes, f)
	}
	return fishes, nil
}

func (r *baitRepo) LinkToFish(ctx context.Context, fishID, baitID string, score int, notes string) error {
	query := `
		INSERT INTO fish_baits (fish_id, bait_id, effectiveness_score, notes)
		VALUES ($1, $2, $3, $4)
		ON CONFLICT (fish_id, bait_id) 
		DO UPDATE SET effectiveness_score = EXCLUDED.effectiveness_score, notes = EXCLUDED.notes
	`
	_, err := r.db.Exec(ctx, query, fishID, baitID, score, notes)
	return err
}

func (r *baitRepo) UnlinkFromFish(ctx context.Context, fishID, baitID string) error {
	query := `DELETE FROM fish_baits WHERE fish_id = $1 AND bait_id = $2`
	_, err := r.db.Exec(ctx, query, fishID, baitID)
	return err
}

func (r *baitRepo) Update(ctx context.Context, b *core.Bait) error {
	query := `
		UPDATE baits
		SET name = $1, slug = $2, type = $3, description = $4, usage_method = $5, 
		    image_url = $6, icon_url = $7, updated_at = NOW()
		WHERE id = $8 AND deleted_at IS NULL
	`
	_, err := r.db.Exec(ctx, query,
		b.Name, b.Slug, b.Type, b.Description, b.UsageMethod, b.ImageURL, b.IconURL, b.ID,
	)
	return err
}

func (r *baitRepo) Delete(ctx context.Context, id string) error {
	query := `UPDATE baits SET deleted_at = NOW() WHERE id = $1`
	_, err := r.db.Exec(ctx, query, id)
	return err
}

