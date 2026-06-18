package core

import (
	"context"
	"time"
)

type Fish struct {
	ID             string
	Name           string
	Slug           string
	ScientificName string
	Description    string
	Habitat        string
	WaterType      string
	ActivityTime   string
	Difficulty     string
	Size           string
	Weight         string
	ImageURL       string
	IconURL        string
	CreatedAt      time.Time
}

type RecommendedBait struct {
	ID                 string
	Name               string
	Slug               string
	Type               string
	ImageURL           string
	EffectivenessScore int
	Notes              string
}

type FishRepository interface {
	Create(ctx context.Context, fish *Fish) error
	FindBySlug(ctx context.Context, slug string) (*Fish, error)
	FindAll(ctx context.Context, limit, offset int) ([]*Fish, int, error)
	GetRecommendedBaits(ctx context.Context, fishSlug string) ([]*RecommendedBait, error)
	LinkBait(ctx context.Context, fishID, baitID string, score int, notes string) error
}

type FishService interface {
	CreateFish(ctx context.Context, req interface{}) (*Fish, error)
	GetFishBySlug(ctx context.Context, slug string) (*Fish, error)
	GetAllFishes(ctx context.Context, page, limit int) ([]*Fish, int, error)
	GetRecommendedBaits(ctx context.Context, fishSlug string) ([]*RecommendedBait, error)
	LinkBaitToFish(ctx context.Context, fishID, baitID string, score int, notes string) error
}
