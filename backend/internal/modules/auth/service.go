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

func (s *authService) GetAllUsers(ctx context.Context, page, limit int) ([]*core.User, int, error) {
	if page < 1 {
		page = 1
	}
	if limit < 1 || limit > 100 {
		limit = 10
	}
	offset := (page - 1) * limit

	return s.repo.FindAll(ctx, limit, offset)
}

func (s *authService) UpdateUserRole(ctx context.Context, id string, role string) error {
	if role != "admin" && role != "member" && role != "moderator" {
		return errors.New("invalid role")
	}
	return s.repo.UpdateRole(ctx, id, role)
}

func (s *authService) UpdateProfile(ctx context.Context, id string, fullName string, avatarURL string) (*core.User, error) {
	if fullName == "" {
		return nil, errors.New("full name cannot be empty")
	}
	err := s.repo.UpdateProfile(ctx, id, fullName, avatarURL)
	if err != nil {
		return nil, err
	}
	return s.repo.GetByID(ctx, id)
}

func (s *authService) DeleteUser(ctx context.Context, id string) error {
	return s.repo.Delete(ctx, id)
}

