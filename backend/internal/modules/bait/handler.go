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
