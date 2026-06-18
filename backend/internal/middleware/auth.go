package middleware

import (
	"github.com/anglerhub/backend/pkg/response"
	"github.com/anglerhub/backend/pkg/utils"
	"github.com/gofiber/fiber/v2"
)

// RequireAuth memastikan user memiliki cookie sesi yang valid
func RequireAuth(jwtSecret string) fiber.Handler {
	return func(c *fiber.Ctx) error {
		// Ambil token dari cookie
		tokenString := c.Cookies("jwt_session")
		if tokenString == "" {
			return c.Status(fiber.StatusUnauthorized).JSON(response.Error("Unauthorized: No session cookie found"))
		}

		// Verifikasi token
		claims, err := utils.VerifyToken(tokenString, jwtSecret)
		if err != nil {
			// Jika token expired atau tidak valid, hapus cookie
			c.ClearCookie("jwt_session")
			return c.Status(fiber.StatusUnauthorized).JSON(response.Error("Unauthorized: Invalid or expired session"))
		}

		// Simpan data user ke context Fiber agar bisa dipakai oleh handler selanjutnya
		c.Locals("user_id", claims.UserID)
		c.Locals("role", claims.Role)

		return c.Next()
	}
}

// RequireRoles membatasi akses berdasarkan role (RBAC)
// Contoh penggunaan: RequireRoles("admin", "moderator")
func RequireRoles(allowedRoles ...string) fiber.Handler {
	return func(c *fiber.Ctx) error {
		userRole, ok := c.Locals("role").(string)
		if !ok {
			return c.Status(fiber.StatusUnauthorized).JSON(response.Error("Unauthorized: Role not found in context"))
		}

		// Cek apakah role user ada di daftar allowedRoles
		isAllowed := false
		for _, role := range allowedRoles {
			if userRole == role {
				isAllowed = true
				break
			}
		}

		if !isAllowed {
			return c.Status(fiber.StatusForbidden).JSON(response.Error("Forbidden: You don't have permission to access this resource"))
		}

		return c.Next()
	}
}
