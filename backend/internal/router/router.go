package router

import (
	"github.com/gofiber/fiber/v2"
	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/anglerhub/backend/internal/middleware"
	"github.com/anglerhub/backend/internal/modules/auth"
	"github.com/anglerhub/backend/internal/modules/bait"
	"github.com/anglerhub/backend/internal/modules/fish"
	"github.com/anglerhub/backend/internal/modules/spot"
	"github.com/anglerhub/backend/internal/modules/stats"
	"github.com/anglerhub/backend/internal/modules/upload"
)

func SetupRoutes(app *fiber.App, db *pgxpool.Pool, jwtSecret string) {
	// 1. Inisialisasi Repository & Service & Handler
	userRepo := auth.NewUserRepository(db)
	authService := auth.NewAuthService(userRepo, jwtSecret)
	authHandler := auth.NewAuthHandler(authService)

	fishRepo := fish.NewFishRepository(db)
	fishService := fish.NewFishService(fishRepo)
	fishHandler := fish.NewFishHandler(fishService)

	baitRepo := bait.NewBaitRepository(db)
	baitService := bait.NewBaitService(baitRepo)
	baitHandler := bait.NewBaitHandler(baitService)

	spotRepo := spot.NewSpotRepository(db)
	spotService := spot.NewSpotService(spotRepo)
	spotHandler := spot.NewSpotHandler(spotService)

	statsRepo := stats.NewStatsRepository(db)
	statsService := stats.NewStatsService(statsRepo)
	statsHandler := stats.NewStatsHandler(statsService)

	uploadHandler := upload.NewUploadHandler()

	// 1b. Serve Static Files
	app.Static("/uploads", "./uploads")

	// 2. Setup Middleware Grouping
	api := app.Group("/api/v1")

	// 3. Public Routes (Tidak butuh login)
	authRoutes := api.Group("/auth")
	authRoutes.Post("/register", authHandler.Register)
	authRoutes.Post("/login", authHandler.Login)

	// FISH (Public)
	fishRoutes := api.Group("/fishes")
	fishRoutes.Get("/", fishHandler.GetAll)
	fishRoutes.Get("/:slug", fishHandler.GetBySlug)
	fishRoutes.Get("/:slug/baits", fishHandler.GetBaits)

	// BAIT (Public)
	baitRoutes := api.Group("/baits")
	baitRoutes.Get("/", baitHandler.GetAll)
	baitRoutes.Get("/:slug", baitHandler.GetBySlug)
	baitRoutes.Get("/:slug/fishes", baitHandler.GetFishes)

	// SPOT (Public)
	spotRoutes := api.Group("/spots")
	spotRoutes.Get("/nearby", spotHandler.GetNearby)
	spotRoutes.Get("/", spotHandler.GetAll)
	spotRoutes.Get("/:slug", spotHandler.GetBySlug)
	spotRoutes.Get("/:slug/fishes", spotHandler.GetFishes)
	spotRoutes.Get("/:slug/baits", spotHandler.GetBaits)

	// 4. Protected Routes (Butuh Login)
	protected := api.Group("/", middleware.RequireAuth(jwtSecret))

	// Contoh endpoint untuk tes
	protected.Get("/profile/me", func(c *fiber.Ctx) error {
		userID := c.Locals("user_id").(string)

		user, err := userRepo.GetByID(c.Context(), userID)
		if err != nil {
			return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
				"success": false,
				"message": "Pengguna tidak ditemukan",
			})
		}

		return c.JSON(fiber.Map{
			"success": true,
			"message": "Welcome to your profile",
			"data": fiber.Map{
				"id":         user.ID,
				"email":      user.Email,
				"full_name":  user.FullName,
				"role":       user.Role,
				"avatar_url": user.AvatarURL,
			},
		})
	})

	protected.Put("/profile/me", authHandler.UpdateProfile)
	protected.Post("/upload", uploadHandler.UploadFile)

	// Admin/Moderator Only Routes
	adminGroup := protected.Group("/admin", middleware.RequireRoles("admin", "moderator"))
	adminGroup.Get("/stats", statsHandler.GetStats)

	// Protected mutations for fishes
	adminFishes := protected.Group("/fishes", middleware.RequireRoles("admin", "moderator"))
	adminFishes.Post("/", fishHandler.Create)
	adminFishes.Put("/:id", fishHandler.Update)
	adminFishes.Delete("/:id", fishHandler.Delete)
	adminFishes.Post("/:fish_id/baits/:bait_id", fishHandler.LinkBait)
	adminFishes.Delete("/:fish_id/baits/:bait_id", fishHandler.UnlinkBait)

	// Protected mutations for baits
	adminBaits := protected.Group("/baits", middleware.RequireRoles("admin", "moderator"))
	adminBaits.Post("/", baitHandler.Create)
	adminBaits.Put("/:id", baitHandler.Update)
	adminBaits.Delete("/:id", baitHandler.Delete)
	adminBaits.Post("/:bait_id/fishes/:fish_id", baitHandler.LinkFish)
	adminBaits.Delete("/:bait_id/fishes/:fish_id", baitHandler.UnlinkFish)

	// Protected mutations for spots
	adminSpots := protected.Group("/spots", middleware.RequireRoles("admin", "moderator"))
	adminSpots.Post("/", spotHandler.Create)
	adminSpots.Put("/:id", spotHandler.Update)
	adminSpots.Delete("/:id", spotHandler.Delete)
	adminSpots.Post("/:spot_id/fishes/:fish_id", spotHandler.LinkFish)
	adminSpots.Delete("/:spot_id/fishes/:fish_id", spotHandler.UnlinkFish)
	adminSpots.Post("/:spot_id/baits/:bait_id", spotHandler.LinkBait)
	adminSpots.Delete("/:spot_id/baits/:bait_id", spotHandler.UnlinkBait)

	// Admin-only User management
	adminUsers := protected.Group("/users", middleware.RequireRoles("admin"))
	adminUsers.Get("/", authHandler.GetAll)
	adminUsers.Put("/:id/role", authHandler.UpdateRole)
	adminUsers.Delete("/:id", authHandler.Delete)
}

