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
		INSERT INTO users (email, password_hash, full_name, role, status, avatar_url)
		VALUES ($1, $2, $3, $4, $5, $6)
		RETURNING id, created_at
	`
	err := r.db.QueryRow(ctx, query,
		user.Email, user.PasswordHash, user.FullName, user.Role, user.Status, user.AvatarURL,
	).Scan(&user.ID, &user.CreatedAt)

	return err
}

func (r *userRepository) GetByEmail(ctx context.Context, email string) (*core.User, error) {
	query := `
		SELECT id, email, password_hash, full_name, role, status, COALESCE(avatar_url, '')
		FROM users
		WHERE email = $1 AND deleted_at IS NULL
	`
	user := &core.User{}
	err := r.db.QueryRow(ctx, query, email).Scan(
		&user.ID, &user.Email, &user.PasswordHash, &user.FullName, &user.Role, &user.Status, &user.AvatarURL,
	)
	if err != nil {
		return nil, err
	}
	return user, nil
}

func (r *userRepository) GetByID(ctx context.Context, id string) (*core.User, error) {
	query := `
		SELECT id, email, password_hash, full_name, role, status, COALESCE(avatar_url, '')
		FROM users
		WHERE id = $1 AND deleted_at IS NULL
	`
	user := &core.User{}
	err := r.db.QueryRow(ctx, query, id).Scan(
		&user.ID, &user.Email, &user.PasswordHash, &user.FullName, &user.Role, &user.Status, &user.AvatarURL,
	)
	if err != nil {
		return nil, err
	}
	return user, nil
}

func (r *userRepository) FindAll(ctx context.Context, limit, offset int) ([]*core.User, int, error) {
	query := `
		SELECT id, email, full_name, role, status, COALESCE(avatar_url, ''), created_at
		FROM users
		WHERE deleted_at IS NULL
		ORDER BY created_at DESC
		LIMIT $1 OFFSET $2
	`
	rows, err := r.db.Query(ctx, query, limit, offset)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()

	var users []*core.User
	for rows.Next() {
		u := &core.User{}
		err := rows.Scan(&u.ID, &u.Email, &u.FullName, &u.Role, &u.Status, &u.AvatarURL, &u.CreatedAt)
		if err != nil {
			return nil, 0, err
		}
		users = append(users, u)
	}

	var total int
	err = r.db.QueryRow(ctx, `SELECT COUNT(id) FROM users WHERE deleted_at IS NULL`).Scan(&total)
	return users, total, err
}

func (r *userRepository) UpdateRole(ctx context.Context, id string, role string) error {
	query := `UPDATE users SET role = $1, updated_at = NOW() WHERE id = $2 AND deleted_at IS NULL`
	_, err := r.db.Exec(ctx, query, role, id)
	return err
}

func (r *userRepository) UpdateProfile(ctx context.Context, id string, fullName string, avatarURL string) error {
	query := `UPDATE users SET full_name = $1, avatar_url = $2, updated_at = NOW() WHERE id = $3 AND deleted_at IS NULL`
	_, err := r.db.Exec(ctx, query, fullName, avatarURL, id)
	return err
}

func (r *userRepository) Delete(ctx context.Context, id string) error {
	query := `UPDATE users SET deleted_at = NOW() WHERE id = $1`
	_, err := r.db.Exec(ctx, query, id)
	return err
}


