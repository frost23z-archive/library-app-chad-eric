export interface User {
	firstName: string
	lastName: string
	email: string
	username: string
}

export interface LoginRequest {
	username: string // Can be username or email
	password: string
}

export interface RegisterRequest {
	firstName: string
	lastName: string
	email: string
	username: string
	password: string
}

export interface LoginResponse {
	token: string
	user: User
}

export interface AuthContextType {
	user: User | null
	token: string | null
	login: (request: LoginRequest) => Promise<void>
	register: (request: RegisterRequest) => Promise<void>
	logout: () => void
	isAuthenticated: boolean
}
