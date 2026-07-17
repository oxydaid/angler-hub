package main

import (
	"context"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/anglerhub/backend/internal/config"
	"github.com/anglerhub/backend/internal/database"
	"github.com/anglerhub/backend/internal/router"
	"github.com/anglerhub/backend/pkg/logger"
	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
)

func main() {
	// 1. Init Config & Logger
	cfg := config.LoadConfig()
	logger.InitLogger(cfg.AppEnv)

	// 2. Init Context dengan timeout untuk startup
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	// 3. Init Database Pool
	dbPool, err := database.NewPostgresDB(ctx, cfg.DBUrl)
	if err != nil {
		logger.Log.Fatal().Err(err).Msg("Failed to connect to database")
	}
	defer dbPool.Close()

	// 4. Init Fiber
	app := fiber.New(fiber.Config{
		DisableStartupMessage: true,
		ReadTimeout:           10 * time.Second,
		WriteTimeout:          10 * time.Second,
		IdleTimeout:           30 * time.Second,
	})

	// Setup CORS untuk koneksi port 3000
	app.Use(cors.New(cors.Config{
		AllowOrigins:     "http://localhost:3000",
		AllowHeaders:     "Origin, Content-Type, Accept, Authorization",
		AllowMethods:     "GET, POST, PUT, DELETE, OPTIONS",
		AllowCredentials: true,
	}))

	router.SetupRoutes(app, dbPool, os.Getenv("JWT_SECRET"))

	// 5. Graceful Shutdown Setup
	go func() {
		logger.Log.Info().Msgf("Server is starting on port %s", cfg.Port)
		if err := app.Listen(":" + cfg.Port); err != nil {
			logger.Log.Fatal().Err(err).Msg("Server failed to start")
		}
	}()

	// Menunggu signal interrupt (Ctrl+C atau SIGTERM dari Docker/K8s)
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, os.Interrupt, syscall.SIGTERM)
	<-quit

	logger.Log.Info().Msg("Gracefully shutting down server...")

	// Memberikan waktu maksimal 10 detik untuk menyelesaikan request berjalan
	if err := app.ShutdownWithTimeout(10 * time.Second); err != nil {
		logger.Log.Error().Err(err).Msg("Server forced to shutdown")
	}

	logger.Log.Info().Msg("Server exiting")
}
