package auth

import (
	"context"
	"github.com/anglerhub/backend/internal/core"
	"github.com/jackc/pgx/v5/pgxpool"
)

type userRepository struct {
	db *pgxpool.Pool
}

func NewUserRepository(db *pgxpool.Pool) core.UserRepository {
	return &userRepository{db: db}
}

func (r *userRepository) Create(ctx context.Context, user *core.User) error {
	query := `
		INSERT INTO users (email, password_hash, full_name, role, status)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id, created_at
	`
	err := r.db.QueryRow(ctx, query,
		user.Email, user.PasswordHash, user.FullName, user.Role, user.Status,
	).Scan(&user.ID, &user.CreatedAt)

	return err
}

func (r *userRepository) GetByEmail(ctx context.Context, email string) (*core.User, error) {
	query := `
		SELECT id, email, password_hash, full_name, role, status
		FROM users
		WHERE email = $1 AND deleted_at IS NULL
	`
	user := &core.User{}
	err := r.db.QueryRow(ctx, query, email).Scan(
		&user.ID, &user.Email, &user.PasswordHash, &user.FullName, &user.Role, &user.Status,
	)
	return user, err
}
