package auth

type RegisterReq struct {
	Email    string `json:"email" validate:"required,email"`
	Password string `json:"password" validate:"required,min=8"`
	FullName string `json:"full_name" validate:"required,min=3"`
}

type LoginReq struct {
	Email    string `json:"email" validate:"required,email"`
	Password string `json:"password" validate:"required"`
}

type UserRes struct {
	ID        string `json:"id"`
	Email     string `json:"email"`
	FullName  string `json:"full_name"`
	Role      string `json:"role"`
	AvatarURL string `json:"avatar_url"`
}

type UpdateRoleReq struct {
	Role string `json:"role" validate:"required"`
}

type UpdateProfileReq struct {
	FullName  string `json:"full_name" validate:"required,min=3"`
	AvatarURL string `json:"avatar_url"`
}

