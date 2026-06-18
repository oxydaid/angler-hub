package fish

type CreateFishReq struct {
	Name           string `json:"name" validate:"required"`
	Slug           string `json:"slug"` // Opsional, jika kosong di-generate otomatis
	ScientificName string `json:"scientific_name"`
	Description    string `json:"description"`
	Habitat        string `json:"habitat"`
	WaterType      string `json:"water_type"`
	ActivityTime   string `json:"activity_time"`
	Difficulty     string `json:"difficulty"`
	Size           string `json:"size"`
	Weight         string `json:"weight"`
	ImageURL       string `json:"image_url"`
	IconURL        string `json:"icon_url"`
}

// DTO untuk payload saat Admin menghubungkan ikan dan umpan
type LinkBaitReq struct {
	EffectivenessScore int    `json:"effectiveness_score" validate:"min=1,max=100"`
	Notes              string `json:"notes"`
}

// DTO untuk response balikan daftar umpan milik ikan tertentu
type RecommendedBaitRes struct {
	ID                 string `json:"id"`
	Name               string `json:"name"`
	Slug               string `json:"slug"`
	Type               string `json:"type"`
	ImageURL           string `json:"image_url"`
	EffectivenessScore int    `json:"effectiveness_score"`
	Notes              string `json:"notes"`
}
