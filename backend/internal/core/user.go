package core

import (
	"context"
	"time"
)

// Entity
type User struct {
	ID           string    `json:"id"`
	Email        string    `json:"email"`
	PasswordHash string    `json:"password_hash,omitempty"`
	FullName     string    `json:"full_name"`
	Role         string    `json:"role"`
	Status       string    `json:"status"`
	AvatarURL    string    `json:"avatar_url"`
	CreatedAt    time.Time `json:"created_at"`
}

// Kontrak Repository (Database)
type UserRepository interface {
	Create(ctx context.Context, user *User) error
	GetByEmail(ctx context.Context, email string) (*User, error)
	GetByID(ctx context.Context, id string) (*User, error)
	FindAll(ctx context.Context, limit, offset int) ([]*User, int, error)
	UpdateRole(ctx context.Context, id string, role string) error
	UpdateProfile(ctx context.Context, id string, fullName string, avatarURL string) error
	Delete(ctx context.Context, id string) error
}

// Kontrak Service (Business Logic)
type AuthService interface {
	Register(ctx context.Context, email, password, fullName string) (*User, error)
	Login(ctx context.Context, email, password string) (string, *User, error)
	GetAllUsers(ctx context.Context, page, limit int) ([]*User, int, error)
	UpdateUserRole(ctx context.Context, id string, role string) error
	UpdateProfile(ctx context.Context, id string, fullName string, avatarURL string) (*User, error)
	DeleteUser(ctx context.Context, id string) error
}
