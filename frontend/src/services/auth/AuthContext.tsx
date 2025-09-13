import { createContext, type ReactNode, useContext, useEffect, useState } from "react"
import type {
	AuthContextType,
	LoginRequest,
	LoginResponse,
	RegisterRequest,
	User
} from "../../types/auth"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const API_BASE_URL = "http://localhost:8080"

export function AuthProvider({ children }: { children: ReactNode }) {
	const [user, setUser] = useState<User | null>(null)
	const [token, setToken] = useState<string | null>(null)
	const [currentLoansCount, setCurrentLoansCount] = useState<number>(0)

	useEffect(() => {
		// Check for existing token on mount
		const savedToken = localStorage.getItem("auth_token")
		if (savedToken) {
			setToken(savedToken)
			// Validate token and get user info
			validateToken(savedToken)
		}
	}, [])

	const validateToken = async (token: string) => {
		try {
			const response = await fetch(`${API_BASE_URL}/api/user/profile`, {
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json"
				}
			})

			if (response.ok) {
				const userData = await response.json()
				setUser(userData)
				// Fetch current loans count for existing valid token
				await fetchCurrentLoansCount(token)
			} else {
				// Token is invalid
				localStorage.removeItem("auth_token")
				setToken(null)
			}
		} catch (error) {
			console.error("Token validation failed:", error)
			localStorage.removeItem("auth_token")
			setToken(null)
		}
	}

	const fetchCurrentLoansCount = async (authToken: string) => {
		try {
			const response = await fetch(`${API_BASE_URL}/api/books/secure/currentloans/count`, {
				headers: {
					Authorization: `Bearer ${authToken}`,
					"Content-Type": "application/json"
				}
			})

			if (response.ok) {
				const count = await response.json()
				setCurrentLoansCount(count)
			}
		} catch (error) {
			console.error("Failed to fetch current loans count:", error)
		}
	}

	const refreshCurrentLoansCount = async () => {
		if (token) {
			await fetchCurrentLoansCount(token)
		}
	}

	const checkoutBook = async (bookId: number): Promise<boolean> => {
		if (!token) {
			throw new Error("Authentication required")
		}

		try {
			const response = await fetch(
				`${API_BASE_URL}/api/books/secure/checkout?bookId=${bookId}`,
				{
					method: "PUT",
					headers: {
						Authorization: `Bearer ${token}`,
						"Content-Type": "application/json"
					}
				}
			)

			if (response.ok) {
				// Refresh loans count after successful checkout
				await fetchCurrentLoansCount(token)
				return true
			} else {
				const errorText = await response.text()
				throw new Error(errorText || "Checkout failed")
			}
		} catch (error) {
			console.error("Checkout error:", error)
			throw error
		}
	}

	const checkIfBookCheckedOut = async (bookId: number): Promise<boolean> => {
		if (!token) {
			return false
		}

		try {
			const response = await fetch(
				`${API_BASE_URL}/api/books/secure/ischeckedout/byuser?bookId=${bookId}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
						"Content-Type": "application/json"
					}
				}
			)

			if (response.ok) {
				return await response.json()
			}
			return false
		} catch (error) {
			console.error("Check checkout status error:", error)
			return false
		}
	}

	const login = async (request: LoginRequest) => {
		try {
			const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify(request)
			})

			if (!response.ok) {
				const errorText = await response.text()
				throw new Error(errorText || "Login failed")
			}

			const data: LoginResponse = await response.json()
			const { token: authToken, user: userData } = data

			setToken(authToken)
			setUser(userData)
			localStorage.setItem("auth_token", authToken)

			// Fetch current loans count after successful login
			await fetchCurrentLoansCount(authToken)
		} catch (error) {
			console.error("Login error:", error)
			throw error
		}
	}

	const register = async (request: RegisterRequest) => {
		try {
			const response = await fetch(`${API_BASE_URL}/api/register`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify(request)
			})

			if (!response.ok) {
				const errorText = await response.text()
				throw new Error(errorText || "Registration failed")
			}

			// Registration successful, user can now login
		} catch (error) {
			console.error("Registration error:", error)
			throw error
		}
	}

	const logout = () => {
		setUser(null)
		setToken(null)
		setCurrentLoansCount(0)
		localStorage.removeItem("auth_token")
	}

	const isAuthenticated = !!user && !!token

	const isAdmin = (): boolean => {
		return user?.role === "ADMIN"
	}

	return (
		<AuthContext.Provider
			value={{
				user,
				isAuthenticated,
				login,
				register,
				logout,
				token,
				currentLoansCount,
				refreshCurrentLoansCount,
				checkoutBook,
				checkIfBookCheckedOut,
				isAdmin
			}}
		>
			{children}
		</AuthContext.Provider>
	)
}

export function useAuth() {
	const context = useContext(AuthContext)
	if (context === undefined) {
		throw new Error("useAuth must be used within an AuthProvider")
	}
	return context
}
