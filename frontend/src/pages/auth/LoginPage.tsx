import { type ChangeEvent, type FormEvent, useEffect, useState } from "react"
import { FaEye, FaEyeSlash } from "react-icons/fa"
import { LuLibrary } from "react-icons/lu"
import { Link, useNavigate } from "react-router"
import { useAuth } from "../../services/auth/AuthContext"
import type { LoginRequest } from "../../types/auth"

const LoginPage = () => {
	const [formData, setFormData] = useState<LoginRequest>({
		username: "", // This field will handle both username and email
		password: ""
	})
	const [showPassword, setShowPassword] = useState(false)
	const [error, setError] = useState<string>("")
	const [loading, setLoading] = useState<boolean>(false)

	const { login, isAuthenticated } = useAuth()
	const navigate = useNavigate()

	useEffect(() => {
		if (isAuthenticated) {
			navigate("/")
		}
	}, [isAuthenticated, navigate])

	const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target
		setFormData(prev => ({
			...prev,
			[name]: value
		}))
	}

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault()
		setError("")
		setLoading(true)

		try {
			await login(formData)
			navigate("/")
		} catch (error: any) {
			setError(error.message || "Login failed. Please try again.")
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-md w-full space-y-8">
				{/* Header */}
				<div className="text-center">
					<div className="mx-auto h-16 w-auto flex justify-center items-center">
						<div className="flex items-center space-x-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl shadow-lg">
							<LuLibrary className="text-2xl" />
							<span className="font-bold text-xl">Library App</span>
						</div>
					</div>
					<h2 className="mt-8 text-center text-3xl font-bold text-gray-900">
						Welcome back
					</h2>
					<p className="mt-2 text-center text-sm text-gray-600">
						Sign in to access your library account
					</p>
				</div>

				{/* Form */}
				<div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
					<form className="space-y-6" onSubmit={handleSubmit}>
						{error && (
							<div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
								{error}
							</div>
						)}

						<div>
							<label
								htmlFor="username"
								className="block text-sm font-medium text-gray-700 mb-2"
							>
								Username or Email
							</label>
							<input
								id="username"
								name="username"
								type="text"
								required
								className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
								placeholder="Enter your username or email"
								value={formData.username}
								onChange={handleInputChange}
							/>
						</div>

						<div>
							<label
								htmlFor="password"
								className="block text-sm font-medium text-gray-700 mb-2"
							>
								Password
							</label>
							<div className="relative">
								<input
									id="password"
									name="password"
									type={showPassword ? "text" : "password"}
									required
									className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
									placeholder="Enter your password"
									value={formData.password}
									onChange={handleInputChange}
								/>
								<button
									type="button"
									onClick={() => setShowPassword(!showPassword)}
									className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
								>
									{showPassword ? (
										<FaEyeSlash className="h-5 w-5" />
									) : (
										<FaEye className="h-5 w-5" />
									)}
								</button>
							</div>
						</div>

						<div>
							<button
								type="submit"
								disabled={loading}
								className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-lg text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] transition-all duration-200 shadow-lg"
							>
								{loading ? (
									<div className="flex items-center">
										<div className="animate-spin -ml-1 mr-3 h-5 w-5 text-white">
											<svg
												className="h-5 w-5"
												xmlns="http://www.w3.org/2000/svg"
												fill="none"
												viewBox="0 0 24 24"
											>
												<circle
													className="opacity-25"
													cx="12"
													cy="12"
													r="10"
													stroke="currentColor"
													strokeWidth="4"
												></circle>
												<path
													className="opacity-75"
													fill="currentColor"
													d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
												></path>
											</svg>
										</div>
										Signing in...
									</div>
								) : (
									"Sign in"
								)}
							</button>
						</div>

						<div className="text-center text-sm text-gray-600">
							Don't have an account?{" "}
							<Link
								to="/register"
								className="font-medium text-purple-600 hover:text-purple-500 transition-colors"
							>
								Sign up here
							</Link>
						</div>
					</form>
				</div>

				{/* Back to home */}
				<div className="text-center">
					<Link
						to="/"
						className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
					>
						← Back to Library
					</Link>
				</div>
			</div>
		</div>
	)
}

export default LoginPage
