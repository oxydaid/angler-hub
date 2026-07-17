package upload

import (
	"fmt"
	"os"
	"path/filepath"
	"time"

	"github.com/google/uuid"
	"github.com/gofiber/fiber/v2"
)

type UploadHandler struct{}

func NewUploadHandler() *UploadHandler {
	return &UploadHandler{}
}

func (h *UploadHandler) UploadFile(c *fiber.Ctx) error {
	file, err := c.FormFile("file")
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"success": false,
			"message": "Tidak ada file yang diunggah",
		})
	}

	// Buat direktori jika belum ada
	uploadDir := "./uploads"
	if err := os.MkdirAll(uploadDir, os.ModePerm); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"success": false,
			"message": "Gagal membuat direktori upload",
		})
	}

	// Buat nama file unik
	ext := filepath.Ext(file.Filename)
	uniqueName := fmt.Sprintf("%d-%s%s", time.Now().Unix(), uuid.New().String()[:8], ext)
	filePath := filepath.Join(uploadDir, uniqueName)

	// Simpan file
	if err := c.SaveFile(file, filePath); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"success": false,
			"message": "Gagal menyimpan file",
		})
	}

	// Kembalikan URL relatif
	return c.JSON(fiber.Map{
		"success": true,
		"message": "File berhasil diunggah",
		"data": fiber.Map{
			"url": fmt.Sprintf("/uploads/%s", uniqueName),
		},
	})
}
