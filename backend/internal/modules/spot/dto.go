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
	Website        string  `json:"website"`
}