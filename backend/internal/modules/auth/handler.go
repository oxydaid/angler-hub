package auth

import (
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
			ID: user.ID, Email: user.Email, FullName: user.FullName, Role: user.Role,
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
			ID: user.ID, Email: user.Email, FullName: user.FullName, Role: user.Role,
		},
	})
}
