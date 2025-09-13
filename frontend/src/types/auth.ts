export interface User {
	firstName: string
	lastName: string
	email: string
	username: string
	role: string
}

export interface LoginRequest {
	usernameOrEmail: string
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
	currentLoansCount: number
	login: (request: LoginRequest) => Promise<void>
	register: (request: RegisterRequest) => Promise<void>
	logout: () => void
	isAuthenticated: boolean
	refreshCurrentLoansCount: () => Promise<void>
	checkoutBook: (bookId: number) => Promise<boolean>
	checkIfBookCheckedOut: (bookId: number) => Promise<boolean>
	isAdmin: () => boolean
}
