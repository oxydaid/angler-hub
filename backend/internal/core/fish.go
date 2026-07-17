package core

import (
	"context"
	"time"
)

type Fish struct {
	ID             string    `json:"id"`
	Name           string    `json:"name"`
	Slug           string    `json:"slug"`
	ScientificName string    `json:"scientific_name"`
	Description    string    `json:"description"`
	Habitat        string    `json:"habitat"`
	WaterType      string    `json:"water_type"`
	ActivityTime   string    `json:"activity_time"`
	Difficulty     string    `json:"difficulty"`
	Size           string    `json:"size"`
	Weight         string    `json:"weight"`
	ImageURL       string    `json:"image_url"`
	IconURL        string    `json:"icon_url"`
	CreatedAt      time.Time `json:"created_at"`
}

type RecommendedBait struct {
	ID                 string `json:"id"`
	Name               string `json:"name"`
	Slug               string `json:"slug"`
	Type               string `json:"type"`
	ImageURL           string `json:"image_url"`
	EffectivenessScore int    `json:"effectiveness_score"`
	Notes              string `json:"notes"`
}


type FishRepository interface {
	Create(ctx context.Context, fish *Fish) error
	FindBySlug(ctx context.Context, slug string) (*Fish, error)
	FindAll(ctx context.Context, limit, offset int) ([]*Fish, int, error)
	GetRecommendedBaits(ctx context.Context, fishSlug string) ([]*RecommendedBait, error)
	LinkBait(ctx context.Context, fishID, baitID string, score int, notes string) error
	UnlinkBait(ctx context.Context, fishID, baitID string) error
	Update(ctx context.Context, fish *Fish) error
	Delete(ctx context.Context, id string) error
}

type FishService interface {
	CreateFish(ctx context.Context, req interface{}) (*Fish, error)
	GetFishBySlug(ctx context.Context, slug string) (*Fish, error)
	GetAllFishes(ctx context.Context, page, limit int) ([]*Fish, int, error)
	GetRecommendedBaits(ctx context.Context, fishSlug string) ([]*RecommendedBait, error)
	LinkBaitToFish(ctx context.Context, fishID, baitID string, score int, notes string) error
	UnlinkBaitFromFish(ctx context.Context, fishID, baitID string) error
	UpdateFish(ctx context.Context, id string, req interface{}) (*Fish, error)
	DeleteFish(ctx context.Context, id string) error
}
