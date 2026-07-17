package bait

import (
	"strconv"

	"github.com/anglerhub/backend/internal/core"
	"github.com/anglerhub/backend/pkg/response"
	"github.com/gofiber/fiber/v2"
)

type BaitHandler struct {
	service core.BaitService
}

func NewBaitHandler(service core.BaitService) *BaitHandler {
	return &BaitHandler{service: service}
}

func (h *BaitHandler) Create(c *fiber.Ctx) error {
	var req CreateBaitReq
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.Error("Invalid request body"))
	}

	bait, err := h.service.CreateBait(c.Context(), &req)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.Status(fiber.StatusCreated).JSON(response.Success("Bait created successfully", bait))
}

func (h *BaitHandler) GetBySlug(c *fiber.Ctx) error {
	slug := c.Params("slug")
	bait, err := h.service.GetBaitBySlug(c.Context(), slug)
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(response.Error("Bait not found"))
	}

	return c.JSON(response.Success("Success", bait))
}

func (h *BaitHandler) GetAll(c *fiber.Ctx) error {
	page, _ := strconv.Atoi(c.Query("page", "1"))
	limit, _ := strconv.Atoi(c.Query("limit", "10"))

	baits, total, err := h.service.GetAllBaits(c.Context(), page, limit)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error("Failed to fetch baits"))
	}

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

	return c.JSON(response.SuccessWithMeta("Success", baits, meta))
}

func (h *BaitHandler) Update(c *fiber.Ctx) error {
	id := c.Params("id")
	var req CreateBaitReq
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.Error("Invalid request body"))
	}

	bait, err := h.service.UpdateBait(c.Context(), id, &req)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.JSON(response.Success("Bait updated successfully", bait))
}

func (h *BaitHandler) Delete(c *fiber.Ctx) error {
	id := c.Params("id")
	err := h.service.DeleteBait(c.Context(), id)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.JSON(response.Success("Bait deleted successfully", nil))
}

func (h *BaitHandler) GetFishes(c *fiber.Ctx) error {
	slug := c.Params("slug")

	fishes, err := h.service.GetRecommendedFishes(c.Context(), slug)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error("Failed to fetch recommended fishes"))
	}

	return c.JSON(response.Success("Success", fishes))
}

func (h *BaitHandler) LinkFish(c *fiber.Ctx) error {
	baitID := c.Params("bait_id")
	fishID := c.Params("fish_id")

	var req LinkFishReq
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.Error("Invalid request body"))
	}

	err := h.service.LinkBaitToFish(c.Context(), baitID, fishID, req.EffectivenessScore, req.Notes)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error("Failed to link fish to bait"))
	}

	return c.JSON(response.Success("Fish linked to bait successfully", nil))
}

func (h *BaitHandler) UnlinkFish(c *fiber.Ctx) error {
	baitID := c.Params("bait_id")
	fishID := c.Params("fish_id")

	err := h.service.UnlinkBaitFromFish(c.Context(), baitID, fishID)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error("Failed to unlink fish from bait"))
	}

	return c.JSON(response.Success("Fish unlinked from bait successfully", nil))
}

