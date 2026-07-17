package bait

type CreateBaitReq struct {
	Name        string `json:"name" validate:"required"`
	Slug        string `json:"slug"`
	Type        string `json:"type"`
	Description string `json:"description"`
	UsageMethod string `json:"usage_method"`
	ImageURL    string `json:"image_url"`
	IconURL     string `json:"icon_url"`
}

type LinkFishReq struct {
	EffectivenessScore int    `json:"effectiveness_score"`
	Notes              string `json:"notes"`
}
