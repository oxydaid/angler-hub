package core

import (
	"context"
	"time"
)

// Entity
type User struct {
	ID           string
	Email        string
	PasswordHash string
	FullName     string
	Role         string
	Status       string
	CreatedAt    time.Time
}

// Kontrak Repository (Database)
type UserRepository interface {
	Create(ctx context.Context, user *User) error
	GetByEmail(ctx context.Context, email string) (*User, error)
}

// Kontrak Service (Business Logic)
type AuthService interface {
	Register(ctx context.Context, email, password, fullName string) (*User, error)
	Login(ctx context.Context, email, password string) (string, *User, error)
}
