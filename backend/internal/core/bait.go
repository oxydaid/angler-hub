package core

import (
	"context"
	"time"
)

type Bait struct {
	ID          string    `json:"id"`
	Name        string    `json:"name"`
	Slug        string    `json:"slug"`
	Type        string    `json:"type"`
	Description string    `json:"description"`
	UsageMethod string    `json:"usage_method"`
	ImageURL    string    `json:"image_url"`
	IconURL     string    `json:"icon_url"`
	CreatedAt   time.Time `json:"created_at"`
}

type RecommendedFish struct {
	ID                 string `json:"id"`
	Name               string `json:"name"`
	Slug               string `json:"slug"`
	ScientificName     string `json:"scientific_name"`
	ImageURL           string `json:"image_url"`
	EffectivenessScore int    `json:"effectiveness_score"`
	Notes              string `json:"notes"`
}

type BaitRepository interface {
	Create(ctx context.Context, b *Bait) error
	FindBySlug(ctx context.Context, slug string) (*Bait, error)
	FindAll(ctx context.Context, limit, offset int) ([]*Bait, int, error)
	GetRecommendedFishes(ctx context.Context, baitSlug string) ([]*RecommendedFish, error)
	LinkToFish(ctx context.Context, fishID, baitID string, score int, notes string) error
	UnlinkFromFish(ctx context.Context, fishID, baitID string) error
	Update(ctx context.Context, b *Bait) error
	Delete(ctx context.Context, id string) error
}

type BaitService interface {
	CreateBait(ctx context.Context, req interface{}) (*Bait, error)
	GetBaitBySlug(ctx context.Context, slug string) (*Bait, error)
	GetAllBaits(ctx context.Context, page, limit int) ([]*Bait, int, error)
	GetRecommendedFishes(ctx context.Context, baitSlug string) ([]*RecommendedFish, error)
	LinkBaitToFish(ctx context.Context, baitID, fishID string, score int, notes string) error
	UnlinkBaitFromFish(ctx context.Context, baitID, fishID string) error
	UpdateBait(ctx context.Context, id string, req interface{}) (*Bait, error)
	DeleteBait(ctx context.Context, id string) error
}
