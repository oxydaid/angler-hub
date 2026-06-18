package core

import (
	"context"
	"time"
)

type Bait struct {
	ID          string
	Name        string
	Slug        string
	Type        string
	Description string
	UsageMethod string
	ImageURL    string
	IconURL     string
	CreatedAt   time.Time
}

type BaitRepository interface {
	Create(ctx context.Context, b *Bait) error
	FindBySlug(ctx context.Context, slug string) (*Bait, error)
	FindAll(ctx context.Context, limit, offset int) ([]*Bait, int, error)

	// Fungsi pivot
	LinkToFish(ctx context.Context, fishID, baitID string, score int, notes string) error
}

type BaitService interface {
	CreateBait(ctx context.Context, req interface{}) (*Bait, error)
	GetBaitBySlug(ctx context.Context, slug string) (*Bait, error)
	GetAllBaits(ctx context.Context, page, limit int) ([]*Bait, int, error)
}
