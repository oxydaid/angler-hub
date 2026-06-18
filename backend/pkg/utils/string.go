package utils

import (
	"regexp"
	"strings"
)

func GenerateSlug(title string) string {
	// Ubah ke lowercase
	slug := strings.ToLower(title)
	// Hapus karakter non-alphanumeric (sisakan spasi)
	re := regexp.MustCompile(`[^a-z0-9\s]+`)
	slug = re.ReplaceAllString(slug, "")
	// Ganti spasi dengan hyphen
	slug = strings.ReplaceAll(strings.TrimSpace(slug), " ", "-")
	return slug
}
