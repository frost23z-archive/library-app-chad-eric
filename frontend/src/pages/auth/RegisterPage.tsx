import { type ChangeEvent, type FormEvent, useEffect, useState } from "react"
import { FaEye, FaEyeSlash } from "react-icons/fa"
import { LuLibrary } from "react-icons/lu"
import { Link, useNavigate } from "react-router"
import { useAuth } from "../../services/auth/AuthContext"
import type { RegisterRequest } from "../../types/auth"

const RegisterPage = () => {
	const [formData, setFormData] = useState<RegisterRequest>({
		firstName: "",
		lastName: "",
		email: "",
		username: "",
		password: ""
	})
	const [confirmPassword, setConfirmPassword] = useState<string>("")
	const [showPassword, setShowPassword] = useState(false)
	const [showConfirmPassword, setShowConfirmPassword] = useState(false)
	const [error, setError] = useState<string>("")
	const [loading, setLoading] = useState<boolean>(false)
	const [success, setSuccess] = useState<boolean>(false)

	const { register, isAuthenticated } = useAuth()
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

		// Validation
		if (formData.password !== confirmPassword) {
			setError("Passwords do not match")
			return
		}

		if (formData.password.length < 8) {
			setError("Password must be at least 8 characters long")
			return
		}

		setLoading(true)

		try {
			await register(formData)
			setSuccess(true)
			setTimeout(() => {
				navigate("/login")
			}, 2000)
		} catch (error: any) {
			setError(error.message || "Registration failed. Please try again.")
		} finally {
			setLoading(false)
		}
	}

	if (success) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
				<div className="max-w-md w-full space-y-8 text-center">
					<div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
						<div className="mx-auto h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
							<svg
								className="h-8 w-8 text-green-600"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M5 13l4 4L19 7"
								></path>
							</svg>
						</div>
						<h2 className="text-2xl font-bold text-gray-900 mb-2">Account Created!</h2>
						<p className="text-gray-600 mb-4">
							Your account has been successfully created. You can now sign in with
							your credentials.
						</p>
						<p className="text-sm text-gray-500">Redirecting to login page...</p>
					</div>
				</div>
			</div>
		)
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
						Join our library
					</h2>
					<p className="mt-2 text-center text-sm text-gray-600">
						Create your account to start borrowing books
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

						{/* Name fields */}
						<div className="grid grid-cols-2 gap-4">
							<div>
								<label
									htmlFor="firstName"
									className="block text-sm font-medium text-gray-700 mb-2"
								>
									First Name
								</label>
								<input
									id="firstName"
									name="firstName"
									type="text"
									required
									className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
									placeholder="John"
									value={formData.firstName}
									onChange={handleInputChange}
								/>
							</div>
							<div>
								<label
									htmlFor="lastName"
									className="block text-sm font-medium text-gray-700 mb-2"
								>
									Last Name
								</label>
								<input
									id="lastName"
									name="lastName"
									type="text"
									required
									className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
									placeholder="Doe"
									value={formData.lastName}
									onChange={handleInputChange}
								/>
							</div>
						</div>

						<div>
							<label
								htmlFor="email"
								className="block text-sm font-medium text-gray-700 mb-2"
							>
								Email Address
							</label>
							<input
								id="email"
								name="email"
								type="email"
								required
								className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
								placeholder="john.doe@example.com"
								value={formData.email}
								onChange={handleInputChange}
							/>
						</div>

						<div>
							<label
								htmlFor="username"
								className="block text-sm font-medium text-gray-700 mb-2"
							>
								Username
							</label>
							<input
								id="username"
								name="username"
								type="text"
								required
								className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
								placeholder="johndoe"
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
									placeholder="At least 8 characters"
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
							<label
								htmlFor="confirmPassword"
								className="block text-sm font-medium text-gray-700 mb-2"
							>
								Confirm Password
							</label>
							<div className="relative">
								<input
									id="confirmPassword"
									name="confirmPassword"
									type={showConfirmPassword ? "text" : "password"}
									required
									className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
									placeholder="Confirm your password"
									value={confirmPassword}
									onChange={e => setConfirmPassword(e.target.value)}
								/>
								<button
									type="button"
									onClick={() => setShowConfirmPassword(!showConfirmPassword)}
									className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
								>
									{showConfirmPassword ? (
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
										Creating account...
									</div>
								) : (
									"Create Account"
								)}
							</button>
						</div>

						<div className="text-center text-sm text-gray-600">
							Already have an account?{" "}
							<Link
								to="/login"
								className="font-medium text-purple-600 hover:text-purple-500 transition-colors"
							>
								Sign in here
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

export default RegisterPage
