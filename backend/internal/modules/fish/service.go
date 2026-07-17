package fish

import (
	"context"
	"errors"

	"github.com/anglerhub/backend/internal/core"
	"github.com/anglerhub/backend/pkg/utils"
)

type fishService struct {
	repo core.FishRepository
}

func NewFishService(repo core.FishRepository) core.FishService {
	return &fishService{repo: repo}
}

func (s *fishService) CreateFish(ctx context.Context, req interface{}) (*core.Fish, error) {
	// Parsing DTO ke Entitas
	dto, ok := req.(*CreateFishReq)
	if !ok {
		return nil, errors.New("invalid request payload")
	}

	// Generate Slug otomatis jika kosong
	slug := dto.Slug
	if slug == "" {
		slug = utils.GenerateSlug(dto.Name)
	}

	// TODO: Di sistem skala besar, kita perlu mengecek apakah slug ini sudah ada di DB.
	// Jika ada, tambahkan angka random di belakangnya (misal: ikan-mas-123).

	fish := &core.Fish{
		Name:           dto.Name,
		Slug:           slug,
		ScientificName: dto.ScientificName,
		Description:    dto.Description,
		Habitat:        dto.Habitat,
		WaterType:      dto.WaterType,
		ActivityTime:   dto.ActivityTime,
		Difficulty:     dto.Difficulty,
		Size:           dto.Size,
		Weight:         dto.Weight,
		ImageURL:       dto.ImageURL,
		IconURL:        dto.IconURL,
	}

	err := s.repo.Create(ctx, fish)
	return fish, err
}

func (s *fishService) GetFishBySlug(ctx context.Context, slug string) (*core.Fish, error) {
	return s.repo.FindBySlug(ctx, slug)
}

func (s *fishService) GetAllFishes(ctx context.Context, page, limit int) ([]*core.Fish, int, error) {
	if page < 1 {
		page = 1
	}
	if limit < 1 || limit > 100 {
		limit = 10 // Default limit
	}
	offset := (page - 1) * limit

	return s.repo.FindAll(ctx, limit, offset)
}

func (s *fishService) GetRecommendedBaits(ctx context.Context, fishSlug string) ([]*core.RecommendedBait, error) {
	return s.repo.GetRecommendedBaits(ctx, fishSlug)
}

func (s *fishService) LinkBaitToFish(ctx context.Context, fishID, baitID string, score int, notes string) error {
	return s.repo.LinkBait(ctx, fishID, baitID, score, notes)
}

func (s *fishService) UnlinkBaitFromFish(ctx context.Context, fishID, baitID string) error {
	return s.repo.UnlinkBait(ctx, fishID, baitID)
}

func (s *fishService) UpdateFish(ctx context.Context, id string, req interface{}) (*core.Fish, error) {
	dto, ok := req.(*CreateFishReq)
	if !ok {
		return nil, errors.New("invalid request payload")
	}

	slug := dto.Slug
	if slug == "" {
		slug = utils.GenerateSlug(dto.Name)
	}

	fish := &core.Fish{
		ID:             id,
		Name:           dto.Name,
		Slug:           slug,
		ScientificName: dto.ScientificName,
		Description:    dto.Description,
		Habitat:        dto.Habitat,
		WaterType:      dto.WaterType,
		ActivityTime:   dto.ActivityTime,
		Difficulty:     dto.Difficulty,
		Size:           dto.Size,
		Weight:         dto.Weight,
		ImageURL:       dto.ImageURL,
		IconURL:        dto.IconURL,
	}

	err := s.repo.Update(ctx, fish)
	return fish, err
}

func (s *fishService) DeleteFish(ctx context.Context, id string) error {
	return s.repo.Delete(ctx, id)
}

