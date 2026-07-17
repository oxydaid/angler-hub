package stats

import (
	"github.com/anglerhub/backend/pkg/response"
	"github.com/gofiber/fiber/v2"
)

type StatsHandler struct {
	service StatsService
}

func NewStatsHandler(service StatsService) *StatsHandler {
	return &StatsHandler{service: service}
}

func (h *StatsHandler) GetStats(c *fiber.Ctx) error {
	stats, err := h.service.GetDashboardStats(c.Context())
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error("Gagal memuat statistik"))
	}
	return c.JSON(response.Success("Berhasil memuat statistik", stats))
}
