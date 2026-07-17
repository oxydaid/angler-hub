package spot

import (
	"strconv"

	"github.com/gofiber/fiber/v2"
	"github.com/anglerhub/backend/internal/core"
	"github.com/anglerhub/backend/pkg/response"
)

type SpotHandler struct {
	service core.SpotService
}

func NewSpotHandler(service core.SpotService) *SpotHandler {
	return &SpotHandler{service: service}
}

func (h *SpotHandler) Create(c *fiber.Ctx) error {
	var req CreateSpotReq
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.Error("Invalid request body"))
	}

	spot, err := h.service.CreateSpot(c.Context(), &req)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.Status(fiber.StatusCreated).JSON(response.Success("Spot created successfully", spot))
}

func (h *SpotHandler) GetBySlug(c *fiber.Ctx) error {
	slug := c.Params("slug")
	spot, err := h.service.GetSpotBySlug(c.Context(), slug)
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(response.Error("Spot not found"))
	}

	return c.JSON(response.Success("Success", spot))
}

func (h *SpotHandler) GetNearby(c *fiber.Ctx) error {
	latStr := c.Query("lat")
	lngStr := c.Query("lng")
	radiusStr := c.Query("radius", "5000") // Default 5km

	if latStr == "" || lngStr == "" {
		return c.Status(fiber.StatusBadRequest).JSON(response.Error("Latitude (lat) and Longitude (lng) are required"))
	}

	lat, errLat := strconv.ParseFloat(latStr, 64)
	lng, errLng := strconv.ParseFloat(lngStr, 64)
	radius, errRad := strconv.Atoi(radiusStr)

	if errLat != nil || errLng != nil || errRad != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.Error("Invalid coordinate or radius format"))
	}

	spots, err := h.service.GetNearbySpots(c.Context(), lat, lng, radius)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error("Failed to search nearby spots"))
	}

	return c.JSON(response.Success("Nearby spots retrieved successfully", spots))
}

func (h *SpotHandler) GetAll(c *fiber.Ctx) error {
	page, _ := strconv.Atoi(c.Query("page", "1"))
	limit, _ := strconv.Atoi(c.Query("limit", "10"))

	spots, total, err := h.service.GetAllSpots(c.Context(), page, limit)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error("Failed to fetch spots"))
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

	return c.JSON(response.SuccessWithMeta("Success", spots, meta))
}

func (h *SpotHandler) Update(c *fiber.Ctx) error {
	id := c.Params("id")
	var req CreateSpotReq
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.Error("Invalid request body"))
	}

	spot, err := h.service.UpdateSpot(c.Context(), id, &req)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.JSON(response.Success("Spot updated successfully", spot))
}

func (h *SpotHandler) Delete(c *fiber.Ctx) error {
	id := c.Params("id")
	err := h.service.DeleteSpot(c.Context(), id)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.JSON(response.Success("Spot deleted successfully", nil))
}

func (h *SpotHandler) LinkFish(c *fiber.Ctx) error {
	spotID := c.Params("spot_id")
	fishID := c.Params("fish_id")

	var req LinkFishReq
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.Error("Invalid request body"))
	}

	err := h.service.LinkFishToSpot(c.Context(), spotID, fishID, req.Percentage, req.AvgWeight, req.MaxWeight)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.JSON(response.Success("Fish linked to spot successfully", nil))
}

func (h *SpotHandler) UnlinkFish(c *fiber.Ctx) error {
	spotID := c.Params("spot_id")
	fishID := c.Params("fish_id")

	err := h.service.UnlinkFishFromSpot(c.Context(), spotID, fishID)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.JSON(response.Success("Fish unlinked from spot successfully", nil))
}

func (h *SpotHandler) LinkBait(c *fiber.Ctx) error {
	spotID := c.Params("spot_id")
	baitID := c.Params("bait_id")

	var req LinkBaitReq
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.Error("Invalid request body"))
	}

	err := h.service.LinkBaitToSpot(c.Context(), spotID, baitID, req.EffectivenessScore, req.Notes)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.JSON(response.Success("Bait linked to spot successfully", nil))
}

func (h *SpotHandler) UnlinkBait(c *fiber.Ctx) error {
	spotID := c.Params("spot_id")
	baitID := c.Params("bait_id")

	err := h.service.UnlinkBaitFromSpot(c.Context(), spotID, baitID)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.JSON(response.Success("Bait unlinked from spot successfully", nil))
}

func (h *SpotHandler) GetFishes(c *fiber.Ctx) error {
	slug := c.Params("slug")

	fishes, err := h.service.GetSpotFishes(c.Context(), slug)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.JSON(response.Success("Success", fishes))
}

func (h *SpotHandler) GetBaits(c *fiber.Ctx) error {
	slug := c.Params("slug")

	baits, err := h.service.GetSpotBaits(c.Context(), slug)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.JSON(response.Success("Success", baits))
}