package config

import (
	"os"

	"github.com/anglerhub/backend/pkg/logger"
	"github.com/joho/godotenv"
)

type Config struct {
	AppEnv   string
	Port     string
	DBUrl    string
	RedisUrl string
}

func LoadConfig() *Config {
	err := godotenv.Load()
	if err != nil {
		logger.Log.Warn().Msg(".env file not found, using system environment variables")
	}

	dbURL := "postgres://" + os.Getenv("DB_USER") + ":" + os.Getenv("DB_PASSWORD") +
		"@" + os.Getenv("DB_HOST") + ":" + os.Getenv("DB_PORT") +
		"/" + os.Getenv("DB_NAME") + "?sslmode=" + os.Getenv("DB_SSLMODE")

	return &Config{
		AppEnv:   os.Getenv("APP_ENV"),
		Port:     os.Getenv("PORT"),
		DBUrl:    dbURL,
		RedisUrl: os.Getenv("REDIS_HOST") + ":" + os.Getenv("REDIS_PORT"),
	}
}
