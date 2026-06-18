package core

import (
	"context"
	"time"
)

type Spot struct {
	ID             string
	Name           string
	Slug           string
	Description    string
	Address        string
	Latitude       float64
	Longitude      float64
	EntryFee       float64
	OperatingHours string
	Contact        string
	Whatsapp       string
	Instagram      string
	Facebook       string
	Website        string
	CreatedAt      time.Time
}

type SpotRepository interface {
	Create(ctx context.Context, s *Spot) error
	FindBySlug(ctx context.Context, slug string) (*Spot, error)
	FindAll(ctx context.Context, limit, offset int) ([]*Spot, int, error)
	// Query Geospasial
	FindNearby(ctx context.Context, lat, lng float64, radiusMeters int) ([]*Spot, error)
}

type SpotService interface {
	CreateSpot(ctx context.Context, req interface{}) (*Spot, error)
	GetSpotBySlug(ctx context.Context, slug string) (*Spot, error)
	GetNearbySpots(ctx context.Context, lat, lng float64, radiusMeters int) ([]*Spot, error)
	GetAllSpots(ctx context.Context, page, limit int) ([]*Spot, int, error)
}