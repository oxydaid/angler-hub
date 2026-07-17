package stats

import (
	"context"
)

type StatsResponse struct {
	TotalSpots  int `json:"total_spots"`
	TotalFishes int `json:"total_fishes"`
	TotalBaits  int `json:"total_baits"`
	TotalUsers  int `json:"total_users"`
}

type StatsService interface {
	GetDashboardStats(ctx context.Context) (*StatsResponse, error)
}

type statsService struct {
	repo StatsRepository
}

func NewStatsService(repo StatsRepository) StatsService {
	return &statsService{repo: repo}
}

func (s *statsService) GetDashboardStats(ctx context.Context) (*StatsResponse, error) {
	spots, err := s.repo.GetTotalSpots(ctx)
	if err != nil {
		return nil, err
	}

	fishes, err := s.repo.GetTotalFishes(ctx)
	if err != nil {
		return nil, err
	}

	baits, err := s.repo.GetTotalBaits(ctx)
	if err != nil {
		return nil, err
	}

	users, err := s.repo.GetTotalUsers(ctx)
	if err != nil {
		return nil, err
	}

	return &StatsResponse{
		TotalSpots:  spots,
		TotalFishes: fishes,
		TotalBaits:  baits,
		TotalUsers:  users,
	}, nil
}
