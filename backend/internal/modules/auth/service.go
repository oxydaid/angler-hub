package auth

import (
	"context"
	"errors"
	"time"

	"github.com/anglerhub/backend/internal/core"
	"github.com/anglerhub/backend/pkg/utils"
)

type authService struct {
	repo      core.UserRepository
	jwtSecret string
}

func NewAuthService(repo core.UserRepository, jwtSecret string) core.AuthService {
	return &authService{repo: repo, jwtSecret: jwtSecret}
}

func (s *authService) Register(ctx context.Context, email, password, fullName string) (*core.User, error) {
	// Cek apakah email sudah ada
	existing, _ := s.repo.GetByEmail(ctx, email)
	if existing != nil {
		return nil, errors.New("email already registered")
	}

	hash, err := utils.HashPassword(password)
	if err != nil {
		return nil, err
	}

	user := &core.User{
		Email:        email,
		PasswordHash: hash,
		FullName:     fullName,
		Role:         "member", // Default role
		Status:       "active",
	}

	err = s.repo.Create(ctx, user)
	return user, err
}

func (s *authService) Login(ctx context.Context, email, password string) (string, *core.User, error) {
	user, err := s.repo.GetByEmail(ctx, email)
	if err != nil {
		return "", nil, errors.New("invalid credentials")
	}

	if user.Status != "active" {
		return "", nil, errors.New("account is not active")
	}

	if !utils.CheckPasswordHash(password, user.PasswordHash) {
		return "", nil, errors.New("invalid credentials")
	}

	// Buat JWT Token
	token, err := utils.GenerateToken(user.ID, user.Role, s.jwtSecret, 24*time.Hour)
	return token, user, err
}
