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
