package core

import (
	"context"
	"time"
)

type Spot struct {
	ID             string    `json:"id"`
	Name           string    `json:"name"`
	Slug           string    `json:"slug"`
	Description    string    `json:"description"`
	Address        string    `json:"address"`
	Latitude       float64   `json:"latitude"`
	Longitude      float64   `json:"longitude"`
	EntryFee       float64   `json:"entry_fee"`
	OperatingHours string    `json:"operating_hours"`
	Contact        string    `json:"contact"`
	Whatsapp       string    `json:"whatsapp"`
	Instagram      string    `json:"instagram"`
	Facebook       string    `json:"facebook"`
	Tiktok         string    `json:"tiktok"`
	Website        string    `json:"website"`
	ImageURL       string    `json:"image_url"`
	Categories     []string  `json:"categories"`
	MapURL         string    `json:"map_url"`
	Rating         float64   `json:"rating"`
	CreatedAt      time.Time `json:"created_at"`
}

type SpotFish struct {
	FishID      string  `json:"fish_id"`
	FishName    string  `json:"fish_name"`
	FishSlug    string  `json:"fish_slug"`
	FishIconURL string  `json:"fish_icon_url"`
	Percentage  int     `json:"percentage"`
	AvgWeight   float64 `json:"avg_weight"`
	MaxWeight   float64 `json:"max_weight"`
}

type SpotBait struct {
	BaitID             string  `json:"bait_id"`
	BaitName           string  `json:"bait_name"`
	BaitSlug           string  `json:"bait_slug"`
	BaitType           string  `json:"bait_type"`
	BaitImageURL       string  `json:"bait_image_url"`
	BaitIconURL        string  `json:"bait_icon_url"`
	EffectivenessScore int     `json:"effectiveness_score"`
	Notes              string  `json:"notes"`
}

type SpotRepository interface {
	Create(ctx context.Context, s *Spot) error
	FindBySlug(ctx context.Context, slug string) (*Spot, error)
	FindAll(ctx context.Context, limit, offset int) ([]*Spot, int, error)
	FindNearby(ctx context.Context, lat, lng float64, radiusMeters int) ([]*Spot, error)
	Update(ctx context.Context, s *Spot) error
	Delete(ctx context.Context, id string) error
	GetSpotFishes(ctx context.Context, spotSlug string) ([]*SpotFish, error)
	GetSpotBaits(ctx context.Context, spotSlug string) ([]*SpotBait, error)
	LinkFish(ctx context.Context, spotID, fishID string, percentage int, avgWeight, maxWeight float64) error
	UnlinkFish(ctx context.Context, spotID, fishID string) error
	LinkBait(ctx context.Context, spotID, baitID string, score int, notes string) error
	UnlinkBait(ctx context.Context, spotID, baitID string) error
}

type SpotService interface {
	CreateSpot(ctx context.Context, req interface{}) (*Spot, error)
	GetSpotBySlug(ctx context.Context, slug string) (*Spot, error)
	GetNearbySpots(ctx context.Context, lat, lng float64, radiusMeters int) ([]*Spot, error)
	GetAllSpots(ctx context.Context, page, limit int) ([]*Spot, int, error)
	UpdateSpot(ctx context.Context, id string, req interface{}) (*Spot, error)
	DeleteSpot(ctx context.Context, id string) error
	GetSpotFishes(ctx context.Context, spotSlug string) ([]*SpotFish, error)
	GetSpotBaits(ctx context.Context, spotSlug string) ([]*SpotBait, error)
	LinkFishToSpot(ctx context.Context, spotID, fishID string, percentage int, avgWeight, maxWeight float64) error
	UnlinkFishFromSpot(ctx context.Context, spotID, fishID string) error
	LinkBaitToSpot(ctx context.Context, spotID, baitID string, score int, notes string) error
	UnlinkBaitFromSpot(ctx context.Context, spotID, baitID string) error
}