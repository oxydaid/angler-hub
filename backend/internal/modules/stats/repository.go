package stats

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
)

type StatsRepository interface {
	GetTotalSpots(ctx context.Context) (int, error)
	GetTotalFishes(ctx context.Context) (int, error)
	GetTotalBaits(ctx context.Context) (int, error)
	GetTotalUsers(ctx context.Context) (int, error)
}

type statsRepo struct {
	db *pgxpool.Pool
}

func NewStatsRepository(db *pgxpool.Pool) StatsRepository {
	return &statsRepo{db: db}
}

func (r *statsRepo) GetTotalSpots(ctx context.Context) (int, error) {
	var count int
	err := r.db.QueryRow(ctx, "SELECT COUNT(*) FROM spots WHERE deleted_at IS NULL").Scan(&count)
	return count, err
}

func (r *statsRepo) GetTotalFishes(ctx context.Context) (int, error) {
	var count int
	err := r.db.QueryRow(ctx, "SELECT COUNT(*) FROM fishes WHERE deleted_at IS NULL").Scan(&count)
	return count, err
}

func (r *statsRepo) GetTotalBaits(ctx context.Context) (int, error) {
	var count int
	err := r.db.QueryRow(ctx, "SELECT COUNT(*) FROM baits WHERE deleted_at IS NULL").Scan(&count)
	return count, err
}

func (r *statsRepo) GetTotalUsers(ctx context.Context) (int, error) {
	var count int
	err := r.db.QueryRow(ctx, "SELECT COUNT(*) FROM users").Scan(&count)
	return count, err
}
