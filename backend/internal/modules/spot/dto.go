package spot

type CreateSpotReq struct {
	Name           string  `json:"name" validate:"required"`
	Slug           string  `json:"slug"`
	Description    string  `json:"description"`
	Address        string  `json:"address"`
	Latitude       float64 `json:"latitude" validate:"required,latitude"`
	Longitude      float64 `json:"longitude" validate:"required,longitude"`
	EntryFee       float64 `json:"entry_fee"`
	OperatingHours string  `json:"operating_hours"`
	Contact        string  `json:"contact"`
	Whatsapp       string  `json:"whatsapp"`
	Instagram      string  `json:"instagram"`
	Facebook       string  `json:"facebook"`
	Tiktok         string   `json:"tiktok"`
	Website        string   `json:"website"`
	ImageURL       string   `json:"image_url"`
	Categories     []string `json:"categories"`
	MapURL         string   `json:"map_url"`
	Rating         float64  `json:"rating"`
}

type LinkFishReq struct {
	Percentage int     `json:"percentage" validate:"required,min=1,max=100"`
	AvgWeight  float64 `json:"avg_weight"`
	MaxWeight  float64 `json:"max_weight"`
}

type LinkBaitReq struct {
	EffectivenessScore int    `json:"effectiveness_score" validate:"required,min=1,max=100"`
	Notes              string `json:"notes"`
}