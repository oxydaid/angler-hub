package logger

import (
	"os"
	"time"

	"github.com/rs/zerolog"
)

var Log zerolog.Logger

func InitLogger(env string) {
	// Konfigurasi waktu standar ISO8601
	zerolog.TimeFieldFormat = time.RFC3339

	if env == "development" {
		// Output Console berwarna untuk development
		Log = zerolog.New(zerolog.ConsoleWriter{Out: os.Stdout, TimeFormat: time.RFC3339}).
			With().
			Timestamp().
			Caller(). // Menampilkan file & line number tempat log dipanggil
			Logger()
	} else {
		// Output JSON murni untuk production
		Log = zerolog.New(os.Stdout).
			With().
			Timestamp().
			Logger()
	}
}
