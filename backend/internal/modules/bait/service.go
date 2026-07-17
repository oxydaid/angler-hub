package bait

import (
	"context"
	"errors"

	"github.com/anglerhub/backend/internal/core"
	"github.com/anglerhub/backend/pkg/utils"
)

type baitService struct {
	repo core.BaitRepository
}

func NewBaitService(repo core.BaitRepository) core.BaitService {
	return &baitService{repo: repo}
}

func (s *baitService) CreateBait(ctx context.Context, req interface{}) (*core.Bait, error) {
	dto, ok := req.(*CreateBaitReq)
	if !ok {
		return nil, errors.New("invalid request payload")
	}

	slug := dto.Slug
	if slug == "" {
		slug = utils.GenerateSlug(dto.Name)
	}

	bait := &core.Bait{
		Name:        dto.Name,
		Slug:        slug,
		Type:        dto.Type,
		Description: dto.Description,
		UsageMethod: dto.UsageMethod,
		ImageURL:    dto.ImageURL,
		IconURL:     dto.IconURL,
	}

	err := s.repo.Create(ctx, bait)
	return bait, err
}

func (s *baitService) GetBaitBySlug(ctx context.Context, slug string) (*core.Bait, error) {
	return s.repo.FindBySlug(ctx, slug)
}

func (s *baitService) GetAllBaits(ctx context.Context, page, limit int) ([]*core.Bait, int, error) {
	if page < 1 {
		page = 1
	}
	if limit < 1 || limit > 100 {
		limit = 10
	}
	offset := (page - 1) * limit

	return s.repo.FindAll(ctx, limit, offset)
}

func (s *baitService) GetRecommendedFishes(ctx context.Context, baitSlug string) ([]*core.RecommendedFish, error) {
	return s.repo.GetRecommendedFishes(ctx, baitSlug)
}

func (s *baitService) LinkBaitToFish(ctx context.Context, baitID, fishID string, score int, notes string) error {
	return s.repo.LinkToFish(ctx, fishID, baitID, score, notes)
}

func (s *baitService) UnlinkBaitFromFish(ctx context.Context, baitID, fishID string) error {
	return s.repo.UnlinkFromFish(ctx, fishID, baitID)
}

func (s *baitService) UpdateBait(ctx context.Context, id string, req interface{}) (*core.Bait, error) {
	dto, ok := req.(*CreateBaitReq)
	if !ok {
		return nil, errors.New("invalid request payload")
	}

	slug := dto.Slug
	if slug == "" {
		slug = utils.GenerateSlug(dto.Name)
	}

	bait := &core.Bait{
		ID:          id,
		Name:        dto.Name,
		Slug:        slug,
		Type:        dto.Type,
		Description: dto.Description,
		UsageMethod: dto.UsageMethod,
		ImageURL:    dto.ImageURL,
		IconURL:     dto.IconURL,
	}

	err := s.repo.Update(ctx, bait)
	return bait, err
}

func (s *baitService) DeleteBait(ctx context.Context, id string) error {
	return s.repo.Delete(ctx, id)
}

