package database

import (
	"context"
	"time"

	"github.com/anglerhub/backend/pkg/logger"
	"github.com/jackc/pgx/v5/pgxpool"
)

func NewPostgresDB(ctx context.Context, connString string) (*pgxpool.Pool, error) {
	config, err := pgxpool.ParseConfig(connString)
	if err != nil {
		return nil, err
	}

	// Optimasi Connection Pool
	config.MaxConns = 50                      // Maksimal koneksi simultan
	config.MinConns = 10                      // Minimal koneksi standby
	config.MaxConnLifetime = time.Hour        // Koneksi di-refresh setiap jam
	config.MaxConnIdleTime = 30 * time.Minute // Tutup koneksi yang nganggur

	pool, err := pgxpool.NewWithConfig(ctx, config)
	if err != nil {
		return nil, err
	}

	// Test koneksi
	if err := pool.Ping(ctx); err != nil {
		return nil, err
	}

	logger.Log.Info().Msg("Successfully connected to PostgreSQL Database")
	return pool, nil
}
