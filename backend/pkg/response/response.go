package response

// Pagination menyimpan metadata untuk data yang berhalaman
type Pagination struct {
	Page       int `json:"page"`
	Limit      int `json:"limit"`
	Total      int `json:"total"`
	TotalPages int `json:"total_pages"`
}

// APIResponse adalah standar seragam untuk seluruh response balikan server
type APIResponse struct {
	Success bool        `json:"success"`
	Message string      `json:"message"`
	Data    interface{} `json:"data,omitempty"`
	Meta    *Pagination `json:"meta,omitempty"`
	Errors  interface{} `json:"errors,omitempty"`
}

// Opsional: Helper function agar tidak perlu menulis struct panjang berulang kali di handler

// Success merender response sukses dengan data
func Success(message string, data interface{}) APIResponse {
	return APIResponse{
		Success: true,
		Message: message,
		Data:    data,
	}
}

// SuccessWithMeta merender response sukses untuk list data dengan pagination
func SuccessWithMeta(message string, data interface{}, meta *Pagination) APIResponse {
	return APIResponse{
		Success: true,
		Message: message,
		Data:    data,
		Meta:    meta,
	}
}

// Error merender response gagal secara umum
func Error(message string) APIResponse {
	return APIResponse{
		Success: false,
		Message: message,
	}
}

// ValidationError merender response gagal akibat input tidak valid
func ValidationError(message string, errors interface{}) APIResponse {
	return APIResponse{
		Success: false,
		Message: message,
		Errors:  errors,
	}
}
