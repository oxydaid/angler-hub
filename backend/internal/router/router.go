package router

import (
	"github.com/gofiber/fiber/v2"
	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/anglerhub/backend/internal/middleware"
	"github.com/anglerhub/backend/internal/modules/auth"
	"github.com/anglerhub/backend/internal/modules/bait"
	"github.com/anglerhub/backend/internal/modules/fish"
	"github.com/anglerhub/backend/internal/modules/spot"
)

func SetupRoutes(app *fiber.App, db *pgxpool.Pool, jwtSecret string) {
	// 1. Inisialisasi Repository & Service & Handler
	userRepo := auth.NewUserRepository(db)
	authService := auth.NewAuthService(userRepo, jwtSecret)
	authHandler := auth.NewAuthHandler(authService)

	// 2. Setup Middleware Grouping
	api := app.Group("/api/v1")

	// 3. Public Routes (Tidak butuh login)
	authRoutes := api.Group("/auth")
	authRoutes.Post("/register", authHandler.Register)
	authRoutes.Post("/login", authHandler.Login)
	// Catatan: Logout cukup membuat handler yang memanggil c.ClearCookie("jwt_session")

	// 4. Protected Routes (Butuh Login)
	protected := api.Group("/", middleware.RequireAuth(jwtSecret))

	// Contoh endpoint untuk tes
	protected.Get("/profile/me", func(c *fiber.Ctx) error {
		userID := c.Locals("user_id").(string)
		role := c.Locals("role").(string)

		return c.JSON(fiber.Map{
			"success": true,
			"message": "Welcome to your profile",
			"data": fiber.Map{
				"user_id": userID,
				"role":    role,
			},
		})
	})

	// 5. Admin/Moderator Only Routes
	adminRoutes := protected.Group("/admin", middleware.RequireRoles("admin", "moderator"))
	adminRoutes.Get("/dashboard-stats", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{"success": true, "message": "Welcome Admin!"})
	})

	// FISH
	fishRepo := fish.NewFishRepository(db)
	fishService := fish.NewFishService(fishRepo) // Implementasi service tidak saya jabarkan detail demi menghemat baris, fokusnya ke mapping DTO -> Entitas
	fishHandler := fish.NewFishHandler(fishService)

	// Public routes (Read-only)
	fishRoutes := api.Group("/fishes")
	fishRoutes.Get("/", fishHandler.GetAll)
	fishRoutes.Get("/:slug", fishHandler.GetBySlug)
	fishRoutes.Get("/:slug/baits", fishHandler.GetBaits)

	// Protected routes (Admin/Moderator only untuk mutasi data)
	adminFishes := protected.Group("/fishes", middleware.RequireRoles("admin", "moderator"))
	adminFishes.Post("/", fishHandler.Create)
	adminFishes.Put("/:id", fishHandler.Update)    // Menyusul
	adminFishes.Delete("/:id", fishHandler.Delete) // Menyusul
	adminFishes.Post("/:fish_id/baits/:bait_id", fishHandler.LinkBait)

	// BAIT
	// Inisialisasi Modul Bait
	baitRepo := bait.NewBaitRepository(db)
	baitService := bait.NewBaitService(baitRepo)
	baitHandler := bait.NewBaitHandler(baitService)

	// Public Routes
	baitRoutes := api.Group("/baits")
	baitRoutes.Get("/", baitHandler.GetAll)
	baitRoutes.Get("/:slug", baitHandler.GetBySlug)

	// Protected Routes (Admin/Moderator)
	adminBaits := protected.Group("/baits", middleware.RequireRoles("admin", "moderator"))
	adminBaits.Post("/", baitHandler.Create)

	// SPOT
	// Inisialisasi Modul Spot
	spotRepo := spot.NewSpotRepository(db)
	spotService := spot.NewSpotService(spotRepo)
	spotHandler := spot.NewSpotHandler(spotService)

	// Public Routes
	spotRoutes := api.Group("/spots")

	// PENTING: /nearby harus di atas /:slug
	spotRoutes.Get("/nearby", spotHandler.GetNearby)
	spotRoutes.Get("/", spotHandler.GetAll) // Anda perlu melengkapi dummy handler ini
	spotRoutes.Get("/:slug", spotHandler.GetBySlug)

	// Protected Routes (Admin/Moderator)
	adminSpots := protected.Group("/spots", middleware.RequireRoles("admin", "moderator"))
	adminSpots.Post("/", spotHandler.Create)
}
