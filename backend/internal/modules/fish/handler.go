package fish

import (
	"strconv"

	"github.com/anglerhub/backend/internal/core"
	"github.com/anglerhub/backend/pkg/response"
	"github.com/gofiber/fiber/v2"
)

type FishHandler struct {
	service core.FishService
}

func NewFishHandler(service core.FishService) *FishHandler {
	return &FishHandler{service: service}
}

func (h *FishHandler) Create(c *fiber.Ctx) error {
	var req CreateFishReq
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.Error("Invalid request body"))
	}

	fish, err := h.service.CreateFish(c.Context(), &req)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.Status(fiber.StatusCreated).JSON(response.Success("Fish created successfully", fish))
}

func (h *FishHandler) GetBySlug(c *fiber.Ctx) error {
	slug := c.Params("slug")
	fish, err := h.service.GetFishBySlug(c.Context(), slug)
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(response.Error("Fish not found"))
	}

	return c.JSON(response.Success("Success", fish))
}

func (h *FishHandler) GetAll(c *fiber.Ctx) error {
	page, _ := strconv.Atoi(c.Query("page", "1"))
	limit, _ := strconv.Atoi(c.Query("limit", "10"))

	fishes, total, err := h.service.GetAllFishes(c.Context(), page, limit)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error("Failed to fetch fishes"))
	}

	// Kalkulasi total pages
	totalPages := total / limit
	if total%limit != 0 {
		totalPages++
	}

	meta := &response.Pagination{
		Page:       page,
		Limit:      limit,
		Total:      total,
		TotalPages: totalPages,
	}

	return c.JSON(response.SuccessWithMeta("Success", fishes, meta))
}

func (h *FishHandler) Update(c *fiber.Ctx) error {
	id := c.Params("id")
	var req CreateFishReq
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.Error("Invalid request body"))
	}

	fish, err := h.service.UpdateFish(c.Context(), id, &req)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.JSON(response.Success("Fish updated successfully", fish))
}

func (h *FishHandler) Delete(c *fiber.Ctx) error {
	id := c.Params("id")
	err := h.service.DeleteFish(c.Context(), id)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.JSON(response.Success("Fish deleted successfully", nil))
}

// Tambahkan ke FishHandler

func (h *FishHandler) LinkBait(c *fiber.Ctx) error {
	fishID := c.Params("fish_id")
	baitID := c.Params("bait_id")

	var req LinkBaitReq
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.Error("Invalid request body"))
	}

	// Panggil service (yang meneruskan ke Repo)
	err := h.service.LinkBaitToFish(c.Context(), fishID, baitID, req.EffectivenessScore, req.Notes)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error("Failed to link bait to fish"))
	}

	return c.JSON(response.Success("Bait linked to fish successfully", nil))
}

func (h *FishHandler) UnlinkBait(c *fiber.Ctx) error {
	fishID := c.Params("fish_id")
	baitID := c.Params("bait_id")

	err := h.service.UnlinkBaitFromFish(c.Context(), fishID, baitID)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error("Failed to unlink bait from fish"))
	}

	return c.JSON(response.Success("Bait unlinked from fish successfully", nil))
}

func (h *FishHandler) GetBaits(c *fiber.Ctx) error {
	slug := c.Params("slug")

	baits, err := h.service.GetRecommendedBaits(c.Context(), slug)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error("Failed to fetch recommended baits"))
	}

	return c.JSON(response.Success("Success", baits))
}
