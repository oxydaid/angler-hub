package auth

import (
	"strconv"
	"time"

	"github.com/anglerhub/backend/internal/core"
	"github.com/anglerhub/backend/pkg/response" // Sesuaikan path utils response Anda
	"github.com/gofiber/fiber/v2"
)

type AuthHandler struct {
	service core.AuthService
}

func NewAuthHandler(service core.AuthService) *AuthHandler {
	return &AuthHandler{service: service}
}

func (h *AuthHandler) Register(c *fiber.Ctx) error {
	var req RegisterReq
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.APIResponse{
			Success: false, Message: "Invalid request body",
		})
	}

	// TODO: Integrate validator payload here

	user, err := h.service.Register(c.Context(), req.Email, req.Password, req.FullName)
	if err != nil {
		return c.Status(fiber.StatusConflict).JSON(response.APIResponse{
			Success: false, Message: err.Error(),
		})
	}

	return c.Status(fiber.StatusCreated).JSON(response.APIResponse{
		Success: true, Message: "Registration successful", Data: UserRes{
			ID: user.ID, Email: user.Email, FullName: user.FullName, Role: user.Role, AvatarURL: user.AvatarURL,
		},
	})
}

func (h *AuthHandler) Login(c *fiber.Ctx) error {
	var req LoginReq
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.APIResponse{
			Success: false, Message: "Invalid request body",
		})
	}

	token, user, err := h.service.Login(c.Context(), req.Email, req.Password)
	if err != nil {
		return c.Status(fiber.StatusUnauthorized).JSON(response.APIResponse{
			Success: false, Message: err.Error(),
		})
	}

	// Set HttpOnly Cookie untuk Keamanan XSS
	c.Cookie(&fiber.Cookie{
		Name:     "jwt_session",
		Value:    token,
		Path:     "/",
		Expires:  time.Now().Add(24 * time.Hour),
		HTTPOnly: true,
		Secure:   true,     // Wajib true di Production (HTTPS)
		SameSite: "Strict", // Mencegah serangan CSRF
	})

	return c.JSON(response.APIResponse{
		Success: true, Message: "Login successful", Data: UserRes{
			ID: user.ID, Email: user.Email, FullName: user.FullName, Role: user.Role, AvatarURL: user.AvatarURL,
		},
	})
}

func (h *AuthHandler) GetAll(c *fiber.Ctx) error {
	page := 1
	if pageStr := c.Query("page"); pageStr != "" {
		if p, err := strconv.Atoi(pageStr); err == nil {
			page = p
		}
	}
	limit := 10
	if limitStr := c.Query("limit"); limitStr != "" {
		if l, err := strconv.Atoi(limitStr); err == nil {
			limit = l
		}
	}

	users, total, err := h.service.GetAllUsers(c.Context(), page, limit)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error("Failed to fetch users"))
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

	// Map users to UserRes to avoid exposing password hash
	var usersRes []UserRes
	for _, u := range users {
		usersRes = append(usersRes, UserRes{
			ID:        u.ID,
			Email:     u.Email,
			FullName:  u.FullName,
			Role:      u.Role,
			AvatarURL: u.AvatarURL,
		})
	}

	return c.JSON(response.SuccessWithMeta("Success", usersRes, meta))
}

func (h *AuthHandler) UpdateRole(c *fiber.Ctx) error {
	id := c.Params("id")
	var req UpdateRoleReq
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.Error("Invalid request body"))
	}

	err := h.service.UpdateUserRole(c.Context(), id, req.Role)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.JSON(response.Success("User role updated successfully", nil))
}

func (h *AuthHandler) UpdateProfile(c *fiber.Ctx) error {
	userID := c.Locals("user_id").(string)

	var req UpdateProfileReq
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(response.APIResponse{
			Success: false, Message: "Invalid request body",
		})
	}

	user, err := h.service.UpdateProfile(c.Context(), userID, req.FullName, req.AvatarURL)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.APIResponse{
			Success: false, Message: err.Error(),
		})
	}

	return c.JSON(response.APIResponse{
		Success: true, Message: "Profile updated successfully", Data: UserRes{
			ID:        user.ID,
			Email:     user.Email,
			FullName:  user.FullName,
			Role:      user.Role,
			AvatarURL: user.AvatarURL,
		},
	})
}

func (h *AuthHandler) Delete(c *fiber.Ctx) error {
	id := c.Params("id")
	err := h.service.DeleteUser(c.Context(), id)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(response.Error(err.Error()))
	}

	return c.JSON(response.Success("User deleted successfully", nil))
}

