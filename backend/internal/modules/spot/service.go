package spot

import (
	"context"
	"errors"

	"github.com/anglerhub/backend/internal/core"
	"github.com/anglerhub/backend/pkg/utils"
)

type spotService struct {
	repo core.SpotRepository
}

func NewSpotService(repo core.SpotRepository) core.SpotService {
	return &spotService{repo: repo}
}

func (s *spotService) CreateSpot(ctx context.Context, req interface{}) (*core.Spot, error) {
	dto, ok := req.(*CreateSpotReq)
	if !ok {
		return nil, errors.New("invalid request payload")
	}

	slug := dto.Slug
	if slug == "" {
		slug = utils.GenerateSlug(dto.Name)
	}

	spot := &core.Spot{
		Name:           dto.Name,
		Slug:           slug,
		Description:    dto.Description,
		Address:        dto.Address,
		Latitude:       dto.Latitude,
		Longitude:      dto.Longitude,
		EntryFee:       dto.EntryFee,
		OperatingHours: dto.OperatingHours,
		Contact:        dto.Contact,
		Whatsapp:       dto.Whatsapp,
		Instagram:      dto.Instagram,
		Facebook:       dto.Facebook,
		Tiktok:         dto.Tiktok,
		Website:        dto.Website,
		MapURL:         dto.MapURL,
		ImageURL:       dto.ImageURL,
		Categories:     dto.Categories,
		Rating:         dto.Rating,
	}

	err := s.repo.Create(ctx, spot)
	return spot, err
}

func (s *spotService) GetSpotBySlug(ctx context.Context, slug string) (*core.Spot, error) {
	return s.repo.FindBySlug(ctx, slug)
}

func (s *spotService) GetNearbySpots(ctx context.Context, lat, lng float64, radiusMeters int) ([]*core.Spot, error) {
	// Batasi radius maksimum untuk mencegah query terlalu berat (misal max 50km)
	if radiusMeters > 50000 {
		radiusMeters = 50000
	}
	return s.repo.FindNearby(ctx, lat, lng, radiusMeters)
}

func (s *spotService) GetAllSpots(ctx context.Context, page, limit int) ([]*core.Spot, int, error) {
	if page < 1 {
		page = 1
	}
	if limit < 1 || limit > 100 {
		limit = 10
	}
	offset := (page - 1) * limit

	return s.repo.FindAll(ctx, limit, offset)
}

func (s *spotService) UpdateSpot(ctx context.Context, id string, req interface{}) (*core.Spot, error) {
	dto, ok := req.(*CreateSpotReq)
	if !ok {
		return nil, errors.New("invalid request payload")
	}

	slug := dto.Slug
	if slug == "" {
		slug = utils.GenerateSlug(dto.Name)
	}

	spot := &core.Spot{
		ID:             id,
		Name:           dto.Name,
		Slug:           slug,
		Description:    dto.Description,
		Address:        dto.Address,
		Latitude:       dto.Latitude,
		Longitude:      dto.Longitude,
		EntryFee:       dto.EntryFee,
		OperatingHours: dto.OperatingHours,
		Contact:        dto.Contact,
		Whatsapp:       dto.Whatsapp,
		Instagram:      dto.Instagram,
		Facebook:       dto.Facebook,
		Tiktok:         dto.Tiktok,
		Website:        dto.Website,
		MapURL:         dto.MapURL,
		ImageURL:       dto.ImageURL,
		Categories:     dto.Categories,
		Rating:         dto.Rating,
	}

	err := s.repo.Update(ctx, spot)
	return spot, err
}

func (s *spotService) DeleteSpot(ctx context.Context, id string) error {
	return s.repo.Delete(ctx, id)
}

func (s *spotService) GetSpotFishes(ctx context.Context, spotSlug string) ([]*core.SpotFish, error) {
	return s.repo.GetSpotFishes(ctx, spotSlug)
}

func (s *spotService) GetSpotBaits(ctx context.Context, spotSlug string) ([]*core.SpotBait, error) {
	return s.repo.GetSpotBaits(ctx, spotSlug)
}

func (s *spotService) LinkFishToSpot(ctx context.Context, spotID, fishID string, percentage int, avgWeight, maxWeight float64) error {
	return s.repo.LinkFish(ctx, spotID, fishID, percentage, avgWeight, maxWeight)
}

func (s *spotService) UnlinkFishFromSpot(ctx context.Context, spotID, fishID string) error {
	return s.repo.UnlinkFish(ctx, spotID, fishID)
}

func (s *spotService) LinkBaitToSpot(ctx context.Context, spotID, baitID string, score int, notes string) error {
	return s.repo.LinkBait(ctx, spotID, baitID, score, notes)
}

func (s *spotService) UnlinkBaitFromSpot(ctx context.Context, spotID, baitID string) error {
	return s.repo.UnlinkBait(ctx, spotID, baitID)
}